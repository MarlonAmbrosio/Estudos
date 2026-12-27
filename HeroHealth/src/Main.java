package br.app.herohealth;
import android.app.Activity;
import android.content.*;
import android.graphics.*;
import android.hardware.*;
import android.os.*;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.nio.FloatBuffer;
import java.util.*;
import ai.onnxruntime.*;

public class Main extends Activity implements SensorEventListener {
    WebView web;
    SensorManager sensors;
    SharedPreferences prefs;
    static final String PERM="android.permission.ACTIVITY_RECOGNITION";
    public void onCreate(Bundle b){
        super.onCreate(b);
        prefs=getSharedPreferences("hero",0);
        sensors=(SensorManager)getSystemService(SENSOR_SERVICE);
        web=new WebView(this);
        web.setOnApplyWindowInsetsListener((v,i)->{
            v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());
            return i.consumeSystemWindowInsets();
        });
        setContentView(web);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setAllowContentAccess(false);
        web.getSettings().setAllowFileAccess(false);
        web.setWebViewClient(new WebViewClient(){
            public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
        });
        web.addJavascriptInterface(new Bridge(),"Hero");
        web.loadUrl("file:///android_asset/index.html");
    }
    public class Bridge {
        @JavascriptInterface public void awake(boolean keep){runOnUiThread(()->web.setKeepScreenOn(keep));}
        @JavascriptInterface public boolean enabled(){return prefs.getBoolean("on",false);}
        @JavascriptInterface public void exitApp(){runOnUiThread(()->finish());}
        @JavascriptInterface public String read(){return prefs.getString("state","");}
        @JavascriptInterface public boolean save(String data){return prefs.edit().putString("state",data).commit();}
        @JavascriptInterface public void steps(boolean enable){runOnUiThread(()->{
            prefs.edit().putBoolean("on",enable).apply();
            if(enable && !allowed())requestPermissions(new String[]{PERM},1);
            else listen();
        });}
        @JavascriptInterface public void photo(boolean meal){runOnUiThread(()->{
            try{startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).setType("image/*").addCategory(Intent.CATEGORY_OPENABLE),meal?2:3);}
            catch(Exception e){message("Não foi possível abrir a galeria.");}
        });}
    }
    boolean allowed(){return Build.VERSION.SDK_INT<29 || checkSelfPermission(PERM)==0;}
    void message(String s){runOnUiThread(()->Toast.makeText(this,s,Toast.LENGTH_LONG).show());}
    public void onRequestPermissionsResult(int id,String[] p,int[] r){listen();}
    public void onResume(){super.onResume();listen();}
    public void onPause(){sensors.unregisterListener(this);super.onPause();}
    public void onBackPressed(){web.evaluateJavascript("goBack()",null);}
    long previous=-1;
    void listen(){
        sensors.unregisterListener(this);
        previous=-1;
        boolean on=prefs.getBoolean("on",false);
        Sensor s=sensors.getDefaultSensor(Sensor.TYPE_STEP_COUNTER);
        boolean ok=on && allowed() && s!=null && sensors.registerListener(this,s,SensorManager.SENSOR_DELAY_NORMAL);
        prefs.edit().putBoolean("on",ok).apply();
        if(on&&!ok)message("Sensor indisponível ou sem permissão. Use o registro manual.");
        web.evaluateJavascript("window.sensorStatus && sensorStatus("+ok+")",null);
    }
    
    public void onAccuracyChanged(Sensor s,int a){}
    public void onSensorChanged(SensorEvent e){
        long n=(long)e.values[0], delta=n-previous;
        if(previous>=0 && delta>0)web.evaluateJavascript("addSteps("+delta+")",null);
        previous=n;
    }
    protected void onActivityResult(int id,int result,Intent intent){
        if(result!=RESULT_OK||intent==null)return;
        web.evaluateJavascript("busyPhoto()",null);
        new Thread(()->{
            try{
                ImageDecoder.Source src=ImageDecoder.createSource(getContentResolver(),intent.getData());
                Bitmap bmp=ImageDecoder.decodeBitmap(src,(decoder,info,s)->{
                    decoder.setAllocator(ImageDecoder.ALLOCATOR_SOFTWARE);
                    decoder.setTargetSampleSize(Math.max(1,Math.max(info.getSize().getWidth(),info.getSize().getHeight())/448));
                });
                int side=Math.min(bmp.getWidth(),bmp.getHeight());
                Bitmap square=Bitmap.createScaledBitmap(Bitmap.createBitmap(bmp,(bmp.getWidth()-side)/2,(bmp.getHeight()-side)/2,side,side),224,224,true);
                ByteArrayOutputStream jpg=new ByteArrayOutputStream();
                square.compress(Bitmap.CompressFormat.JPEG,60,jpg);
                String pic=android.util.Base64.encodeToString(jpg.toByteArray(),android.util.Base64.NO_WRAP);
                int label=-1;
                if(id==2)try{label=predict(square);}catch(Exception|LinkageError err){message("Modelo indisponível. Preencha o prato manualmente.");}
                String time="";
                try(InputStream ex=getContentResolver().openInputStream(intent.getData())){
                    String date=new android.media.ExifInterface(ex).getAttribute("DateTimeOriginal");
                    if(date!=null && date.matches("[0-9]{4}:[0-9]{2}:[0-9]{2} [0-9]{2}:[0-9]{2}:[0-9]{2}"))
                        time=date.substring(0,10).replace(':','-')+"T"+date.substring(11,16);
                }catch(Exception ignored){}
                String js="gotPhoto('"+pic+"',"+label+",'"+time+"')";
                runOnUiThread(()->web.evaluateJavascript(js,null));
            }catch(Exception e){runOnUiThread(()->web.evaluateJavascript("gotPhoto('',-1)",null));}
        }).start();
    }
    int predict(Bitmap bmp)throws Exception{
        float[] data=new float[3*224*224],mean={.485f,.456f,.406f},sd={.229f,.224f,.225f};
        for(int i=0;i<224*224;i++){
            int color=bmp.getPixel(i%224,i/224);
            for(int c=0;c<3;c++)data[c*224*224+i]=(((color>>(16-8*c))&255)/255f-mean[c])/sd[c];
        }
        ByteArrayOutputStream model=new ByteArrayOutputStream();
        try(InputStream in=getAssets().open("food.onnx")){
            byte[] buf=new byte[65536];int n;
            while((n=in.read(buf))!=-1)model.write(buf,0,n);
        }
        OrtEnvironment env=OrtEnvironment.getEnvironment();
        try(OrtSession session=env.createSession(model.toByteArray());
            OnnxTensor tensor=OnnxTensor.createTensor(env,FloatBuffer.wrap(data),new long[]{1,3,224,224});
            OrtSession.Result result=session.run(Collections.singletonMap(session.getInputNames().iterator().next(),tensor))){
            float[] scores=((float[][])result.get(0).getValue())[0];
            int best=0;
            for(int i=1;i<scores.length;i++)if(scores[i]>scores[best])best=i;
            return best;
        }
    }
}


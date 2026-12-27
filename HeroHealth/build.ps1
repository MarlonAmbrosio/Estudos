param($Sdk=$env:ANDROID_HOME,$Version="35.0.0")
$ErrorActionPreference="Stop"
Set-Location $PSScriptRoot
$bt="$Sdk/build-tools/$Version"
$api="$Sdk/platforms/android-35/android.jar"
if(!(Test-Path $api)){$api="$Sdk/platform/android-35/android.jar"}
function Invoke-Checked($tool) {
    & $tool @args
    if($LASTEXITCODE){throw "$tool failed"}
}
New-Item -ItemType Directory -Force build/classes,build/lib | Out-Null
function Get-Asset($Path,$Url,$Sha){
    if(!(Test-Path $Path)){Invoke-WebRequest -Uri $Url -OutFile $Path}
    if((Get-FileHash $Path).Hash -ne $Sha){throw "Hash $Path"}
}
Get-Asset assets/food.onnx https://huggingface.co/AlexKoff88/mobilenet_v2_food101/resolve/main/mobilenet_v2_food101.onnx AF237923FD4636F5C6156059E372871A2B63E4A851F377F1B92AE8C71D018890
Get-Asset build/ort.aar https://repo.maven.apache.org/maven2/com/microsoft/onnxruntime/onnxruntime-android/1.20.0/onnxruntime-android-1.20.0.aar 07A8F71EF890AFED8C6087A56220E6D558A492804276EE2DD7CB7F6262242027
Push-Location build
Invoke-Checked jar xf ort.aar classes.jar jni
Copy-Item jni/* lib -Recurse -Force
Pop-Location
Get-Asset assets/ORT-NOTICES.txt https://raw.githubusercontent.com/microsoft/onnxruntime/v1.20.0/ThirdPartyNotices.txt CF7342F7BA482EF715AE58F5F497A8D3564FA255164175AEA324CD293C5701A0
Copy-Item Apache-2.0.txt,ORT-LICENSE.txt assets/ -Force
Invoke-Checked javac -encoding UTF-8 --release 11 -classpath "$api;build/classes.jar" -d build/classes src/Main.java
Invoke-Checked jar cf build/main.jar -C build/classes .
Invoke-Checked java -cp "$bt/lib/d8.jar" com.android.tools.r8.D8 --min-api 28 --lib $api --output build build/main.jar build/classes.jar
Invoke-Checked "$bt/aapt.exe" package -f -M AndroidManifest.xml -S res -A assets -I $api -F build/temp.apk
Push-Location build
Invoke-Checked jar uf temp.apk classes.dex lib
Invoke-Checked "$bt/zipalign.exe" -f -P 16 4 temp.apk aligned.apk
if(!(Test-Path local.jks)){
    Invoke-Checked keytool -genkeypair -keystore local.jks -storepass android -keypass android -alias hero -dname CN=HeroHealth -keyalg RSA -keysize 3072 -validity 10000
}
Invoke-Checked java -jar "$bt/lib/apksigner.jar" sign --ks local.jks --ks-pass pass:android --out HeroHealth.apk aligned.apk
Invoke-Checked java -jar "$bt/lib/apksigner.jar" verify --verbose HeroHealth.apk
Pop-Location

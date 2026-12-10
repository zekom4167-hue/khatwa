#!/bin/bash
# usage: build.sh VERSION_CODE VERSION_NAME
set -e
SDK=$HOME/sdk; BT=$SDK/build-tools/33.0.2; AJ=$SDK/platforms/android-33/android.jar
cd "$(dirname "$0")"; rm -rf out && mkdir -p out/classes out/dex out/assets
cp -r ../docs out/assets/web; rm -rf out/assets/web/download out/assets/web/sw.js
$BT/aapt2 compile --dir res -o out/res.zip
$BT/aapt2 link -o out/base.apk -I $AJ --manifest AndroidManifest.xml --min-sdk-version 21 --target-sdk-version 33 --version-code $1 --version-name $2 -A out/assets out/res.zip
javac -encoding UTF-8 --release 8 -cp $AJ -d out/classes src/com/khatwa/english/*.java 2>&1 | grep -v "warning" || true
$BT/d8 --lib $AJ --output out/dex $(find out/classes -name '*.class')
cd out && cp base.apk unsigned.apk && cp dex/classes.dex . && zip -q -j unsigned.apk classes.dex && cd ..
$BT/zipalign -f 4 out/unsigned.apk out/aligned.apk
PW=$(cat ../keys/pw.txt)
$BT/apksigner sign --ks ../keys/khatwa.jks --ks-key-alias khatwa --ks-pass pass:$PW --key-pass pass:$PW --out out/Khatwa-$2.apk out/aligned.apk
$BT/apksigner verify out/Khatwa-$2.apk && ls -l out/Khatwa-$2.apk && md5sum out/Khatwa-$2.apk
$BT/aapt2 dump badging out/Khatwa-$2.apk | head -4

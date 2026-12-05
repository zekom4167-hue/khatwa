#!/bin/bash
# usage: release.sh 1.1 "notes"
set -e
V=$1; N=$2; CODE=$(python3 -c "a,b=\"$V\".split('.');print(int(a)*100+int(b))")
export PATH=$(echo ~/jdk/jdk-17*)/bin:$PATH GH_TOKEN="$(cat /home/sandbox/.vault/github-pat-zekom4167-hue-95302b/password)"
cd ~/khatwa
sed -i "s/var C=\"khatwa-v[^\"]*\"/var C=\"khatwa-v$V\"/" docs/sw.js
sed -i "s/window.APPV=\"[^\"]*\"/window.APPV=\"$V\"/" docs/data/changelog.js
node --check docs/app.js
(cd android && ./build.sh $CODE $V >/tmp/build.log 2>&1) || { tail -20 /tmp/build.log; exit 1; }
cp android/out/Khatwa-$V.apk docs/download/
cp android/out/Khatwa-$V.apk docs/download/Khatwa-latest.apk
# keep the 4 newest versioned apks so recent links stay alive; drop older ones
ls -t docs/download/Khatwa-*.apk | grep -v 'Khatwa-latest.apk' | tail -n +5 | while read f; do git rm -q --cached "$f" 2>/dev/null || true; rm -f "$f"; done
git add -A; git commit -qm "Khatwa v$V: $N"
git -c credential.helper='!f(){ echo username=zekom4167-hue; echo password=$GH_TOKEN; };f' push -q https://github.com/zekom4167-hue/khatwa.git main
gh release create v$V android/out/Khatwa-$V.apk --repo zekom4167-hue/khatwa --title "Khatwa $V" --notes "$N" >/dev/null
M=$(md5sum android/out/Khatwa-$V.apk | cut -d' ' -f1)
for i in $(seq 1 12); do curl -sL -o /tmp/dl.apk -w "%{http_code}" https://zekom4167-hue.github.io/khatwa/download/Khatwa-$V.apk > /tmp/code; [ "$(cat /tmp/code)" = 200 ] && [ "$(md5sum /tmp/dl.apk|cut -d' ' -f1)" = "$M" ] && break; sleep 10; done
echo "v$V pages=$(cat /tmp/code) size=$(stat -c%s /tmp/dl.apk) md5=$(md5sum /tmp/dl.apk|cut -d' ' -f1) local=$M"
for i in $(seq 1 12); do curl -sL -o /tmp/dll.apk -w "%{http_code}" https://zekom4167-hue.github.io/khatwa/download/Khatwa-latest.apk > /tmp/codel; [ "$(cat /tmp/codel)" = 200 ] && [ "$(md5sum /tmp/dll.apk|cut -d' ' -f1)" = "$M" ] && break; sleep 10; done
echo "latest pages=$(cat /tmp/codel) md5=$(md5sum /tmp/dll.apk|cut -d' ' -f1)"
echo "https://zekom4167-hue.github.io/khatwa/download/Khatwa-$V.apk"
echo "https://zekom4167-hue.github.io/khatwa/download/Khatwa-latest.apk"

package com.khatwa.english;
import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.HashMap;
import java.util.Locale;

public class MainActivity extends Activity {
  static final String HOST = "appassets.androidplatform.net";
  WebView web; TextToSpeech tts; boolean ttsReady = false;
  FrameLayout root; View customView; WebChromeClient.CustomViewCallback customCb;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().setStatusBarColor(Color.parseColor("#1e40af"));
    root = new FrameLayout(this);
    web = new WebView(this);
    root.addView(web, new FrameLayout.LayoutParams(-1, -1));
    setContentView(root);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    s.setAllowFileAccess(false);
    s.setCacheMode(WebSettings.LOAD_DEFAULT);
    tts = new TextToSpeech(this, st -> {
      if (st == TextToSpeech.SUCCESS) {
        int r = tts.setLanguage(Locale.US);
        if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) tts.setLanguage(Locale.ENGLISH);
        ttsReady = true;
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
          public void onStart(String id) {}
          public void onDone(String id) { fire(id); }
          public void onError(String id) { fire(id); }
          void fire(String id) { final String j = "window.__ttsDone&&window.__ttsDone(" + id + ")"; runOnUiThread(() -> web.evaluateJavascript(j, null)); }
        });
      }
    });
    web.addJavascriptInterface(new Object() {
      @JavascriptInterface public void speak(String text, float rate, int id) {
        if (!ttsReady) { runOnUiThread(() -> web.evaluateJavascript("window.__ttsDone&&window.__ttsDone(" + id + ")", null)); return; }
        tts.setSpeechRate(Math.max(0.3f, Math.min(1.8f, rate)));
        HashMap<String,String> p = new HashMap<>();
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, String.valueOf(id));
      }
      @JavascriptInterface public void stop() { if (ttsReady) tts.stop(); }
    }, "AndroidTTS");
    web.addJavascriptInterface(new Object() {
      @JavascriptInterface public void save(String name, String b64, String mime) {
        String shown = (name == null || name.trim().isEmpty()) ? "khatwa-file" : name.replaceAll("[\\\\/:*?\"<>|]", "_");
        String type = (mime == null || mime.isEmpty()) ? "application/octet-stream" : mime;
        if (type.indexOf(';') >= 0) type = type.substring(0, type.indexOf(';'));
        String where = null; String err = null;
        try {
          byte[] data = android.util.Base64.decode(b64 == null ? "" : b64, android.util.Base64.DEFAULT);
          if (data.length == 0) throw new Exception("empty");
          if (Build.VERSION.SDK_INT >= 29) {
            ContentValues cv = new ContentValues();
            cv.put(MediaStore.Downloads.DISPLAY_NAME, shown);
            cv.put(MediaStore.Downloads.MIME_TYPE, type);
            Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
            if (uri == null) throw new Exception("no downloads entry");
            OutputStream os = getContentResolver().openOutputStream(uri);
            if (os == null) throw new Exception("no stream");
            os.write(data); os.flush(); os.close();
            where = "التنزيلات/" + shown;
          } else {
            File dir = getExternalFilesDir(null);
            if (dir == null) dir = getFilesDir();
            File f = new File(dir, shown);
            FileOutputStream fo = new FileOutputStream(f);
            fo.write(data); fo.flush(); fo.close();
            where = f.getAbsolutePath();
          }
        } catch (Exception e) { err = String.valueOf(e.getMessage()); }
        final String okMsg = where, badMsg = err;
        runOnUiThread(() -> {
          if (okMsg != null) Toast.makeText(MainActivity.this, "اتحفظ الملف في " + okMsg, Toast.LENGTH_LONG).show();
          else Toast.makeText(MainActivity.this, "مش قادر أحفظ الملف" + (badMsg == null ? "" : " (" + badMsg + ")"), Toast.LENGTH_LONG).show();
        });
      }
    }, "AndroidSave");
    web.setDownloadListener((url, ua, cd, mime, len) -> {
      try { if (url != null && url.startsWith("http")) startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) {}
    });
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
        Uri u = req.getUrl();
        if (HOST.equals(u.getHost())) {
          String p = u.getPath(); if (p == null || p.equals("/")) p = "/index.html";
          try {
            InputStream in = getAssets().open("web" + p);
            return new WebResourceResponse(mime(p), "UTF-8", in);
          } catch (Exception e) { return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", new HashMap<String,String>(), new java.io.ByteArrayInputStream(new byte[0])); }
        }
        return null;
      }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
        Uri u = req.getUrl();
        if (HOST.equals(u.getHost())) return false;
        if (req.isForMainFrame()) { try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) {} return true; }
        return false;
      }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public void onShowCustomView(View v, CustomViewCallback cb) {
        if (customView != null) { cb.onCustomViewHidden(); return; }
        customView = v; customCb = cb; web.setVisibility(View.GONE);
        root.addView(v, new FrameLayout.LayoutParams(-1, -1));
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
      }
      @Override public void onHideCustomView() {
        if (customView == null) return;
        root.removeView(customView); customView = null; web.setVisibility(View.VISIBLE);
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        if (customCb != null) customCb.onCustomViewHidden();
      }
    });
    if (b != null) web.restoreState(b); else web.loadUrl("https://" + HOST + "/index.html");
  }
  static String mime(String p) {
    String l = p.toLowerCase();
    if (l.endsWith(".html")) return "text/html";
    if (l.endsWith(".js")) return "text/javascript";
    if (l.endsWith(".css")) return "text/css";
    if (l.endsWith(".json")) return "application/json";
    if (l.endsWith(".txt")) return "text/plain";
    if (l.endsWith(".png")) return "image/png";
    if (l.endsWith(".jpg") || l.endsWith(".jpeg")) return "image/jpeg";
    if (l.endsWith(".webp")) return "image/webp";
    if (l.endsWith(".svg")) return "image/svg+xml";
    if (l.endsWith(".ico")) return "image/x-icon";
    if (l.endsWith(".mp3")) return "audio/mpeg";
    if (l.endsWith(".m4a")) return "audio/mp4";
    if (l.endsWith(".wav")) return "audio/wav";
    if (l.endsWith(".ogg") || l.endsWith(".oga")) return "audio/ogg";
    if (l.endsWith(".mp4")) return "video/mp4";
    if (l.endsWith(".webm")) return "video/webm";
    if (l.endsWith(".woff2")) return "font/woff2";
    if (l.endsWith(".woff")) return "font/woff";
    if (l.endsWith(".ttf")) return "font/ttf";
    if (l.endsWith(".webmanifest")) return "application/manifest+json";
    return "application/octet-stream";
  }
  @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }
  @Override public void onBackPressed() {
    if (customView != null) { web.getWebChromeClient().onHideCustomView(); return; }
    if (web.canGoBack()) web.goBack(); else super.onBackPressed();
  }
  @Override protected void onPause() { super.onPause(); if (ttsReady) tts.stop(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }
  @Override protected void onDestroy() { if (tts != null) { tts.stop(); tts.shutdown(); } web.destroy(); super.onDestroy(); }
}

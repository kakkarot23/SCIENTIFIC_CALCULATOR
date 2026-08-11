package com.example.gundammaapp

import android.annotation.SuppressLint
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity

class MainActivity : ComponentActivity() {
    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val webView = WebView(this)
        
        // Configure WebView settings for modern web app capabilities
        val webSettings: WebSettings = webView.settings
        webSettings.javaScriptEnabled = true
        webSettings.domStorageEnabled = true
        webSettings.databaseEnabled = true
        webSettings.allowFileAccess = true
        webSettings.useWideViewPort = true
        webSettings.loadWithOverviewMode = true

        // Ensure links and redirects open inside the WebView
        webView.webViewClient = WebViewClient()
        webView.webChromeClient = WebChromeClient()

        setContentView(webView)

        // Load the HTML entry point from the assets directory
        webView.loadUrl("file:///android_asset/index.html")
    }

    override fun onBackPressed() {
        // Find the WebView and handle back navigation internally if possible
        // Since we are setting the view programmatically without an ID, we assume the root view is our WebView
        val root = findViewById<android.view.View>(android.R.id.content)
        if (root is android.view.ViewGroup && root.childCount > 0) {
            val webView = root.getChildAt(0) as? WebView
            if (webView != null && webView.canGoBack()) {
                webView.goBack()
                return
            }
        }
        super.onBackPressed()
    }
}

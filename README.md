# flam-assignment

**Android + OpenCV-C++ + OpenGL Assessment + Web — RnD Intern**

This repository contains a time-boxed assessment project that demonstrates
real-time native image processing on Android (OpenCV in C++ via JNI) with
rendering through OpenGL ES, and a minimal TypeScript web viewer to display
sample processed frames.

**Project Layout**
- **`app/`**: Android application source (Kotlin/Java), UI, and Gradle setup.
- **`jni/`**: Native C++ OpenCV processing code and `CMakeLists.txt` for NDK.
- **`gl/`**: OpenGL texture renderer utilities used by the Android app.
- **`web/`**: Minimal TypeScript + HTML viewer that displays a sample processed frame.
- **`docs/`**: Project documentation and setup notes (OpenCV setup, etc.).

**Key Features Implemented**
- **Camera Feed Integration (Android)**: Uses a `TextureView`/`SurfaceTexture` pipeline
	to obtain frames from the camera and forward them to native code.
- **Native OpenCV Processing (C++)**: Frames are sent to JNI and processed in C++.
	A Canny Edge Detection (or grayscale) filter is applied in native code.
- **OpenGL ES Rendering**: Processed frames are uploaded as textures and rendered
	with OpenGL ES 2.0 for smooth preview in the Android UI (target >= 10–15 FPS).
- **Web Viewer (TypeScript)**: A tiny TypeScript web page that displays a static
	processed frame (base64 or static image) and shows basic frame stats (FPS,
	resolution). Demonstrates TypeScript setup and DOM updates.

**Architecture (high level)**
- **Camera -> Java/Kotlin**: Camera frames captured on the Java/Kotlin side
	(in `app/src/main/java/.../camera/`).
- **Java/Kotlin -> JNI**: Frames are passed to native C++ through JNI calls
	(see `NativeProcessor.kt` and `jni/native_processor.cpp`).
- **Native Processing**: OpenCV operations (Canny / grayscale) run in C++.
- **Native -> GL**: Processed frames are provided to the OpenGL uploader/renderer
	(`gl/` and `app/src/.../gl/`) as textures and rendered to the screen.
- **Web Viewer**: The web client (`web/`) shows a saved processed frame and
	overlays minimal stats for debugging or presentation purposes.

**Requirements / Dependencies**
- Android SDK (API level matching `app/build.gradle.kts`)
- Android NDK (r21+ recommended)
- OpenCV for Android (4.x recommended) — native SDK .zip (see `docs/OPENCV_SETUP.md`)
- Node.js + npm (for the `web/` viewer build)

**Build & Run — Android (quick)**
1. Install Android SDK and NDK and ensure `sdk.dir` is set in `local.properties`.
2. Download OpenCV Android SDK and extract it; set the path discovered by
	 CMake. Example (add to `local.properties` or environment):

	 `opencv.dir=/path/to/OpenCV-android-sdk`

3. From project root, build the app:

```bash
./gradlew assembleDebug
```

4. Install on a connected device (or run from Android Studio):

```bash
./gradlew installDebug
```

Notes:
- If the native build cannot find OpenCV headers/libraries, ensure the OpenCV
	SDK path is correctly referenced in `app/CMakeLists.txt` or `jni/CMakeLists.txt`.
- If you use Android Studio, open the project and let it sync Gradle configuration.

**Build & Run — Web Viewer**
1. Change to the `web/` directory:

```bash
cd web
npm install
```

2. Build TypeScript (the repo uses plain `tsc` or a bundled script). Example:

```bash
npx tsc
```

3. Serve the folder (static) to view `index.html`. Quick serve with Python:

```bash
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Or use a lightweight static server:

```bash
npx http-server -c-1 .
```

**Run / Debug Notes**
- To test the full pipeline, deploy the Android app to a real device with a
	camera (emulators often have limited camera support for native pipelines).
- To get a static processed-frame for the `web/` viewer, capture a screenshot
	from the running app (save as PNG) and put it under `web/` or encode as base64
	in the viewer sources.

**Files to Inspect**
- `app/src/main/java/com/example/myapplication/NativeProcessor.kt` — JNI bindings
- `jni/native_processor.cpp` — OpenCV processing implementation
- `gl/gl_texture_uploader.cpp` & `app/src/main/java/.../gl/` — texture upload + renderer
- `web/src/` — TypeScript viewer sources (renderer + stats overlay)

**Testing & Performance**
- Target interactive frame rate: minimum 10–15 FPS. Performance depends on device.
- For profiling, enable logging around JNI calls and timestamp processing durations
	(instrument `native_processor.cpp` and the Java/Kotlin wrapper).

**Known Limitations / TODOs**
- UI is minimal — focus is on pipeline correctness, not polished UX.
- If the OpenCV SDK path is not set, native compilation will fail.
- Bonus features (toggle raw/edge, FPS overlay) can be added — see `app/ui` for
	ideal locations to add a toggle/button.

**Commit History & Evaluation**
- This assessment expects a visible, meaningful commit history. To inspect:

```bash
git log --oneline --graph --decorate
```

Include small commits that show incremental development (camera integration,
JNI bindings, native processing, GL renderer, web viewer).

**Screenshots / Media**
- Add screenshots or a short GIF under `docs/screenshots/` and reference them
	here (replace the placeholders below):

	- `docs/screenshots/app-running.png` — app running with edge-detected preview

**Contact / Author**
- Author: repository owner
- Purpose: 3-day RnD internship assessment (Android + OpenCV-C++ + OpenGL + Web)

If you want, I can also:
- Add example `local.properties` snippet and a `docs/OPENCV_SETUP.md` walkthrough.
- Attach a sample processed PNG into `web/` and wire the viewer to display it.

---
Last updated: November 13, 2025
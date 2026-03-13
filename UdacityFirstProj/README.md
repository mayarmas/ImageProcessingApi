#  Image Resizing API

A simple Node.js + TypeScript API that resizes and caches images using **Express** and **Sharp**.

---

##  Scripts

Available npm scripts:

- `npm run dev` → Start the server in development mode with auto-reload  
- `npm run build` → Compile TypeScript into the `build/` folder  
- `npm start` → Run the compiled server (`node build/index.js`)  
- `npm test` → Run Jasmine test suite (unit + API tests)  
- `npm run lint` → Run ESLint to check for code quality issues  
- `npm run format` → Run Prettier to auto-format code  

---

##  Endpoints

### 1. Home  
GET /Returns a simple message with usage instructions (status 200).

---

### 2. Image Resizing  
GET /api/images?filename=<name>&width=<w>&height=<h>

**Example:**  
[http://localhost:3000/api/images?filename=image&width=400&height=300](http://localhost:3000/api/images?filename=image&width=400&height=300)

---

##  Behavior

- **Caching**  
  - First request creates:  
    ```
    public/thumbs/<filename>_w<width>_h<height>.jpg
    ```
  - Next requests serve the cached version.  
  - Delete the file from `public/thumbs/` to see it regenerate.  

- **Error Handling**  
  - `400` → Missing or invalid parameters  
  - `404` → Source image not found in `public/full/`  

---

##  Project Structure

src/
index.ts # Express server + routes
imageProcessor.ts # Image resizing logic
utils.ts # Helper functions

spec/
apiSpec.ts # API endpoint tests
imageProcessorSpec.ts # Unit tests for resizeImage()
utilsSpec.ts # Unit tests for helpers
support/jasmine.json # Jasmine configuration

public/
full/ # Original images (input)
thumbs/ # Cached resized images (output)

---

##  Extra Functionality

-  Unit tests (imageProcessor + utils) and API tests (SuperTest)  
-  ESLint + Prettier for clean, consistent code  
-  TypeScript for type safety and maintainability  

---

##  How to Run

1. **Install dependencies**
   ```bash
   npm install
2. **Build the project**
   npm run build

3. **Start the server**
npm start
Server runs at: http://localhost:3000
4. **Add images**

Place source images in:

public/full/


Example: public/full/image.jpg

5. **Test the endpoint**
Open in browser:

http://localhost:3000/api/images?filename=image&width=400&height=300


6. **Run tests**

npm test


Expected output:

9 specs, 0 failures
Please find below the basic steps to run the project locally.

**Backend (FastAPI):**

1. Navigate to the project root and create a virtual environment:

   - `python -m venv .venv`
   - Activate it:

     - Windows: `.\.venv\Scripts\activate`
     - Mac/Linux: `source .venv/bin/activate`

2. Install dependencies:

   - `pip install fastapi uvicorn pydantic`

3. Start the backend:

   - `cd backend`
   - `uvicorn main:app --reload`

4. Backend will be available at: `http://localhost:8000`
   (API docs: `http://localhost:8000/docs`)

**Frontend (React):**

1. Open a new terminal and navigate to the frontend folder:

   - `cd frontend`

2. Install dependencies:

   - `npm install`

3. Start the frontend:

   - `npm start`

4. Frontend will run at: `http://localhost:3000`

**Usage:**

- Use the toolbar to add nodes (Input, Text, LLM, Output)
- Drag nodes to reposition them
- Connect nodes using handles
- Type `{{variable}}` inside the Text node to generate dynamic inputs
- Click **Submit Pipeline** to validate the pipeline

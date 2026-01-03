from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Pipeline(BaseModel):
    nodes: list
    edges: list

@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    graph = {n["id"]: [] for n in pipeline.nodes}

    for e in pipeline.edges:
        graph[e["source"]].append(e["target"])

    visited = set()
    stack = set()

    def cycle(v):
        visited.add(v)
        stack.add(v)
        for n in graph[v]:
            if n not in visited and cycle(n):
                return True
            if n in stack:
                return True
        stack.remove(v)
        return False

    is_dag = not any(cycle(n) for n in graph if n not in visited)

    return {
        "num_nodes": len(pipeline.nodes),
        "num_edges": len(pipeline.edges),
        "is_dag": is_dag,
    }

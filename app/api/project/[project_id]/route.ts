import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ project_id: string }> }
) {
  try {
    const { project_id } = await params;
    const username = "bangoobittofsir"; // default account username

    // Fetch project document
    const projRef = doc(db, "users", username, "projects", project_id);
    const projSnap = await getDoc(projRef);

    if (!projSnap.exists()) {
      return NextResponse.json({ error: "Project not found", projectId: project_id }, { status: 404 });
    }

    const projectData = projSnap.data();

    // Fetch controllers / collections
    const controllerCollRef = collection(db, "users", username, "projects", project_id, "controller");
    const controllerSnap = await getDocs(controllerCollRef);
    const controllers = controllerSnap.docs.map(d => ({ id: d.id, ...d.data() }));

    // Fetch db_collections / records if any
    const dbCollectionsRef = collection(db, "users", username, "projects", project_id, "db_collections");
    const dbCollSnap = await getDocs(dbCollectionsRef);
    const dbCollections = dbCollSnap.docs.map(d => ({ id: d.id, ...d.data() }));

    return NextResponse.json({
      success: true,
      projectId: project_id,
      account: "trofbur@gmail.com",
      project: projectData,
      controllers,
      dbCollections,
      timestamp: new Date().toISOString()
    }, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}

export async function OPTIONS() {
  return NextResponse.json({}, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    }
  });
}

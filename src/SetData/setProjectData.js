import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/connect";

/**
 * Create or update a project document in Firestore
 * @param {Object} params
 * @param {string} params.projectId - Unique project identifier
 * @param {string} params.title - Project title
 * @param {string} params.description - Project description
 * @param {string} params.imageUrl - Project image URL
 * @param {Array} params.technologies - Array of technologies used
 * @param {string} params.githubLink - GitHub repository link
 * @param {string} params.liveLink - Live project link
 * @param {Array} params.members - Array of team member UIDs
 * @param {string} params.status - Project status (ongoing, completed, etc.)
 *
 */
export const createProjectDocument = async ({
  projectId,
  title,
  description,
  imageUrl,
  technologies,
  githubLink,
  liveLink,
  members,
  status,
}) => {
  if (!projectId || !title) {
    throw new Error("Project ID and Title are required");
  }

  const projectRef = doc(db, "projects", projectId);

  await setDoc(
    projectRef,
    {
      projectId,
      title,
      description: description || "",
      imageUrl: imageUrl || "",
      technologies: technologies || [],
      githubLink: githubLink || "",
      liveLink: liveLink || "",
      members: members || [],
      status: status || "ongoing",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true } // 👈 prevents overwriting existing data
  );
};

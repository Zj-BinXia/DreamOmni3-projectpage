import type { ResultCase } from "./qualitative-data";

export type ShowcaseCase = ResultCase & { result: string };

function showcasePaths(kind: "editing" | "generation", id: string, inputCount: number) {
  const prefix = kind === "editing" ? "se" : "sg";
  const base = `/showcase/${kind}/${prefix}${id}`;
  return {
    inputs: Array.from({ length: inputCount }, (_, index) => `${base}-input-${index + 1}.webp`),
    result: `${base}-result.webp`,
  };
}

function editingCase(
  id: string,
  task: string,
  instruction: string,
  inputCount = 1,
): ShowcaseCase {
  return { id: `S${id}`, task, instruction, ...showcasePaths("editing", id, inputCount) };
}

function generationCase(
  id: string,
  task: string,
  instruction: string,
  inputCount = 1,
): ShowcaseCase {
  return { id: `S${id}`, task, instruction, ...showcasePaths("generation", id, inputCount) };
}

const instructionEditing = "Scribble and instruction-based editing";
const multimodalEditing = "Scribble and multimodal instruction-based editing";

export const editingShowcaseCases: ShowcaseCase[] = [
  editingCase("01", instructionEditing, "Delete the person inside the red circle."),
  editingCase("02", instructionEditing, "Delete the object inside the red circle."),
  editingCase("03", instructionEditing, "Delete the object inside the red circle."),
  editingCase("04", instructionEditing, "Delete the cat inside the green circle."),
  editingCase("05", instructionEditing, "Add a laptop at the position marked with the red circle."),
  editingCase("06", instructionEditing, "Add a woman who is swimming in the red circle."),
  editingCase("07", instructionEditing, "Add a Husky dog in the red circle."),
  editingCase("08", instructionEditing, "Add a boy inside the black circle."),
  editingCase("09", instructionEditing, "Replace the object in the red circle with a cup."),
  editingCase("10", instructionEditing, "Replace the object in the red circle with a toy lion."),
  editingCase("11", instructionEditing, "Replace the person in the red circle with a panda."),
  editingCase("12", instructionEditing, "Replace the plastic bottle in the red circle with a doll."),
  editingCase("13", instructionEditing, "Add black eyeliner to the person in the red circle."),
  editingCase("14", instructionEditing, "Change the hairstyle of the man in the red circle to a bald head."),
  editingCase("15", instructionEditing, "Make the person in the black circle jump."),
  editingCase("16", instructionEditing, "Change the material of the bag in the red circle to brown leather."),
  editingCase("17", multimodalEditing, "Insert the toy of the second image into the red circle in the first image.", 2),
  editingCase("18", multimodalEditing, "Insert the woman in the red circle from the second image into the red circle in the first image.", 2),
  editingCase("19", multimodalEditing, "Insert the toy of the second image into the red circle in the first image.", 2),
  editingCase("20", multimodalEditing, "Insert the man in the red circle from the second image into the red circle in the first image.", 2),
  editingCase("21", multimodalEditing, "Replace the clothes of the woman in the red circle of the first image with the T-shirt in the second image.", 2),
  editingCase("22", multimodalEditing, "Replace the girl in the red circle of the first image with the girl in the red circle of the second image.", 2),
  editingCase("23", multimodalEditing, "Make the woman's clothing in the red circle of the first image have the same color scheme as the sweater in the red circle of the second image.", 2),
  editingCase("24", multimodalEditing, "Make the woman in the red circle of the first image have the same hairstyle as the woman in the second image.", 2),
  editingCase("25", "Image fusion", "Fuse the objects into the room scene."),
  editingCase("26", "Image fusion", "Mix the girl. The girl is sitting on the sofa."),
  editingCase("27", "Doodle editing", "Render the doodled people, dog, and door realistically in the scene."),
  editingCase("28", "Doodle editing", "Render the mug doodle in a realistic style."),
];

export const generationShowcaseCases: ShowcaseCase[] = [
  generationCase(
    "01",
    "Scribble and multimodal instruction-based generation",
    "In the spaceship, the man from image 2 is standing in the red circle of image 1, and the woman from image 3 is standing in the black circle of image 1.",
    3,
  ),
  generationCase(
    "02",
    "Scribble and multimodal instruction-based generation",
    "The woman from image 2 is standing in the black circle of image 1, and the bird from image 3 is flying in the red square of image 1. The background is a park.",
    3,
  ),
  generationCase(
    "03",
    "Scribble and multimodal instruction-based generation",
    "In front of a house, the man from image 2 is standing in the green circle of image 1, the car from image 4 is parked in the black circle of image 1, and the backpack from image 3 is placed in the red square of image 1 on the car's hood.",
    4,
  ),
  generationCase(
    "04",
    "Scribble and multimodal instruction-based generation",
    "The woman from image 2 is sitting in the red circle of image 1 and has the same makeup as the woman from image 4. The man from image 3 is standing in the black circle. The background is a beach.",
    4,
  ),
  generationCase("05", "Doodle generation", "Render the plane in the image to look realistic."),
  generationCase("06", "Doodle generation", "Render the building in the image to look realistic."),
  generationCase("07", "Doodle generation", "Render the bed and lamp in the image to look realistic."),
  generationCase("08", "Doodle generation", "Snowman and house."),
];

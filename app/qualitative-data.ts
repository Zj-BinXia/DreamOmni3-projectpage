export const modelOrder = [
  ["dreamomni3", "DreamOmni3 (Ours)"],
  ["gpt4o", "GPT-4o"],
  ["nano", "Nano Banana"],
  ["dreamomni2", "DreamOmni2"],
  ["qwen", "Qwen-Edit-2509"],
  ["kontext", "Kontext"],
  ["omnigen2", "OmniGen2"],
] as const;

type ModelKey = (typeof modelOrder)[number][0];

export type ResultCase = {
  id: string;
  task: string;
  instruction: string;
  inputs: string[];
};

export type QualitativeCase = ResultCase & {
  models: Record<ModelKey, string>;
};

function modelPaths(kind: "editing" | "generation", id: string) {
  const prefix = kind === "editing" ? "e" : "g";
  const base = `/qualitative/${kind}/${prefix}${id}`;
  return {
    dreamomni3: `${base}-dreamomni3.webp`,
    gpt4o: `${base}-gpt4o.webp`,
    nano: `${base}-nano.webp`,
    dreamomni2: `${base}-dreamomni2.webp`,
    qwen: `${base}-qwen.webp`,
    kontext: `${base}-kontext.webp`,
    omnigen2: `${base}-omnigen2.webp`,
  };
}

function editingInputs(id: string, count: number) {
  return Array.from({ length: count }, (_, index) =>
    `/qualitative/editing/e${id}-input-${index + 1}.webp`
  );
}

function generationInputs(id: string, count: number) {
  return Array.from({ length: count }, (_, index) =>
    `/qualitative/generation/g${id}-input-${index + 1}.webp`
  );
}

export const editingCases: QualitativeCase[] = [
  {
    id: "01",
    task: "Scribble and instruction-based editing",
    instruction: "Change the color of the car in the black circle to red.",
    inputs: editingInputs("01", 1),
    models: modelPaths("editing", "01"),
  },
  {
    id: "02",
    task: "Scribble and instruction-based editing",
    instruction: "Replace the car in the red circle with a motorcycle.",
    inputs: editingInputs("02", 1),
    models: modelPaths("editing", "02"),
  },
  {
    id: "03",
    task: "Scribble and instruction-based editing",
    instruction: "Add a sun inside the black circle in a clear sky.",
    inputs: editingInputs("03", 1),
    models: modelPaths("editing", "03"),
  },
  {
    id: "04",
    task: "Scribble and instruction-based editing",
    instruction: "Delete the object inside the black circle.",
    inputs: editingInputs("04", 1),
    models: modelPaths("editing", "04"),
  },
  {
    id: "05",
    task: "Scribble and multimodal instruction-based editing",
    instruction: "Insert the woman in the red circle from the second image into the red circle in the first image.",
    inputs: editingInputs("05", 2),
    models: modelPaths("editing", "05"),
  },
  {
    id: "06",
    task: "Scribble and multimodal instruction-based editing",
    instruction: "Insert the toy in the red circle from the second image into the red circle in the first image.",
    inputs: editingInputs("06", 2),
    models: modelPaths("editing", "06"),
  },
  {
    id: "07",
    task: "Scribble and multimodal instruction-based editing",
    instruction: "Replace the toy in the red circle of the first image with the toy in the red circle of the second image.",
    inputs: editingInputs("07", 2),
    models: modelPaths("editing", "07"),
  },
  {
    id: "08",
    task: "Scribble and multimodal instruction-based editing",
    instruction: "Make the object in the red circle of the first image have the same material as the box in the red circle of the second image.",
    inputs: editingInputs("08", 2),
    models: modelPaths("editing", "08"),
  },
  {
    id: "09",
    task: "Doodle editing",
    instruction: "Render the doodle in a realistic style.",
    inputs: editingInputs("09", 1),
    models: modelPaths("editing", "09"),
  },
  {
    id: "10",
    task: "Image fusion",
    instruction: "Fuse the toy into the scene.",
    inputs: editingInputs("10", 1),
    models: modelPaths("editing", "10"),
  },
  {
    id: "11",
    task: "Scribble and multimodal instruction-based editing",
    instruction: "Make the bag in the red circle of the first image have the same color scheme as the printer in the red circle of the second image.",
    inputs: editingInputs("11", 2),
    models: modelPaths("editing", "11"),
  },
  {
    id: "12",
    task: "Scribble and instruction-based editing",
    instruction: "Add a black car inside the blue circle.",
    inputs: editingInputs("12", 1),
    models: modelPaths("editing", "12"),
  },
  {
    id: "13",
    task: "Scribble and instruction-based editing",
    instruction: "Replace the woman in the red circle with a man.",
    inputs: editingInputs("13", 1),
    models: modelPaths("editing", "13"),
  },
  {
    id: "14",
    task: "Image fusion",
    instruction: "The man walks on the rail. Fuse the image.",
    inputs: ["/qualitative/editing/e14-input-2.webp"],
    models: modelPaths("editing", "14"),
  },
];

export const generationCases: QualitativeCase[] = [
  {
    id: "01",
    task: "Scribble and multimodal instruction-based generation",
    instruction: "In the black circle of image 1, the man from image 2 is standing, with a vast blue ocean as the background.",
    inputs: generationInputs("01", 2),
    models: modelPaths("generation", "01"),
  },
  {
    id: "02",
    task: "Scribble and multimodal instruction-based generation",
    instruction: "In the living room, the woman from image 2 is standing in the red circle of image 1, and the cat from image 3 is sleeping in the black square of image 1, resting on the table.",
    inputs: generationInputs("02", 3),
    models: modelPaths("generation", "02"),
  },
  {
    id: "03",
    task: "Scribble and multimodal instruction-based generation",
    instruction: "On the beach, the man from image 2 is standing in the green circle of image 1, the woman from image 3 is standing in the red circle of image 1, and the dog from image 4 is standing in the black box of image 1.",
    inputs: generationInputs("03", 4),
    models: modelPaths("generation", "03"),
  },
  {
    id: "04",
    task: "Scribble and multimodal instruction-based generation",
    instruction: "In the living room, the bottle from image 3 is placed in the black circle of image 1 and has the same pattern as image 4. The cat from image 2 stands in the red circle.",
    inputs: generationInputs("04", 4),
    models: modelPaths("generation", "04"),
  },
  {
    id: "05",
    task: "Scribble and instruction-based generation",
    instruction: "A man is in the red circle, and a woman with long hair is in the green circle. They are shaking hands, with a volcano in the background.",
    inputs: generationInputs("05", 1),
    models: modelPaths("generation", "05"),
  },
  {
    id: "06",
    task: "Scribble and instruction-based generation",
    instruction: "A girl is standing in the red circle, and a boy is sitting in the green circle. They are watching the sunset.",
    inputs: generationInputs("06", 1),
    models: modelPaths("generation", "06"),
  },
  {
    id: "07",
    task: "Doodle generation",
    instruction: "Fish, turtle, and seaweed in the ocean world. Render them realistically.",
    inputs: generationInputs("07", 1),
    models: modelPaths("generation", "07"),
  },
  {
    id: "08",
    task: "Doodle generation",
    instruction: "A person with rabbit ears is watering a tree.",
    inputs: generationInputs("08", 1),
    models: modelPaths("generation", "08"),
  },
];

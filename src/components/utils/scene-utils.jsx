import { Vector3, Box3 } from "three";
export const getModelDimensions = (model) => {
  let box;
  const size = new Vector3();

  if (model) {
    box = new Box3().setFromObject(model);
    box.getSize(size);
  }
  return size;
};

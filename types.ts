
export interface ImagePart {
  data: string; // base64 encoded string
  mimeType: string;
}

export interface EditedImageResult {
  newImage: ImagePart;
  responseText?: string;
}

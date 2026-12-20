export interface UploadedFile { name: string; mimeType: string; data: string }
export interface StartExtras { file?: UploadedFile; jobDescription?: string }

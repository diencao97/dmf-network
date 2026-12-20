export type UploadRequest = { key: string; contentType: string; size: number };
export type PresignedUpload = { uploadUrl: string; downloadUrl: string; key: string; expiresIn: number };

export interface PrivateStorageAdapter {
  createPresignedUpload(request: UploadRequest): Promise<PresignedUpload>;
}

export class ManusStorageAdapter implements PrivateStorageAdapter {
  async createPresignedUpload(_request: UploadRequest): Promise<PresignedUpload> {
    throw new Error("Private storage chưa được cấu hình trong Manus Secrets");
  }
}

export const storageAdapter: PrivateStorageAdapter = new ManusStorageAdapter();

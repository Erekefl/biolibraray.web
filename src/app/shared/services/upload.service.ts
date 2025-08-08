import { BaseService } from './base.service';
import { Injectable } from '@angular/core';
import { UploadFile } from '../interfaces/upload-file';

@Injectable({
  providedIn: 'root'
})
export class UploadService extends BaseService {
  apiUrl = '/api/uploads';

  uploadFile(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.post<UploadFile>(this.apiUrl, formData);
  }

  downloadFile(id: string) {
    return this.http.get<Blob>(this.apiUrl + `/${id}/download`, {
      responseType: 'blob' as 'json'
    });
  }
}

import { NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { saveAs } from 'file-saver';
import { Button } from 'primeng/button';
import { ButtonGroupModule } from 'primeng/buttongroup';
import { ToastService } from '../../services/toast.service';
import { UploadService } from '../../services/upload.service';

@Component({
    selector: 'app-file-upload',
    standalone: true,
    imports: [Button, ButtonGroupModule, NgIf],
    templateUrl: './file-upload.component.html',
    styleUrl: './file-upload.component.scss'
})
export class FileUploadComponent {
    @Input() acceptTypes = '*';
    @Input() maxFileSize = 1000000;
    @Input() control!: AbstractControl;
    @Input() callBack?: (file: FileList) => void;
    @Input() deleteCallback?: () => void;
    @Input() label?: string;
    @Input() outlined?: boolean;

    constructor(
        private toastService: ToastService,
        private uploadService: UploadService
    ) {}

    onFileSelect(event: Event) {
        const files = (event.target as HTMLInputElement).files;
        if (files) {
            this.uploadService.uploadFile(files[0]).subscribe(res => {
                this.control.setValue(res);
                this.control.markAsDirty();
                this.toastService.showToast('info', 'Файл загружен');

                if (this.callBack) {
                    this.callBack(files);
                }
            });
        }
    }

    removeFile() {
        if (this.deleteCallback) {
            this.deleteCallback();
        } else {
            this.control.setValue(null);
            this.control.markAsDirty();
            this.toastService.showToast('info', 'Файл удален');
        }
    }

    downloadFile(id: string) {
        this.uploadService.downloadFile(id).subscribe(saveAs);
    }
}

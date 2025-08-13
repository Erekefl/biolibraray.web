import {Component, OnInit} from "@angular/core";
import {UserService} from "@/pages/user/data-access/user.service";
import {ActivatedRoute, Router} from "@angular/router";
import {AbstractControl, FormBuilder, FormGroup, ValidatorFn, Validators} from "@angular/forms";
import {ToastService} from "@/shared/services/toast.service";
import {UploadFile} from "@/shared/interfaces/upload-file";

@Component({
    selector: "app-user-form",
    templateUrl: "user-form.component.html",
    styleUrls: ["user-form.component.scss"]
})
export class UserFormComponent implements OnInit {
    userId: string;
    form: FormGroup;

    constructor(
        private userService: UserService,
        private formBuilder: FormBuilder,
        private router: Router,
        private route: ActivatedRoute,
        private toastService: ToastService
    ) {
    }

    ngOnInit() {
        this.userId = this.route.snapshot.params['id'];
        this.initForm();
        if (this.userId) {
            this.userService.getUser(this.userId).subscribe(user => {
                this.form.patchValue({...user})
            })
        }
    }

    initForm() {
        const isNew = !this.userId;

        this.form = this.formBuilder.group({
            firstName: ["", Validators.required],
            lastName: ["", Validators.required],
            middleName: [""],
            email: [
                '',
                [
                    Validators.required,
                    Validators.email
                ]
            ],
            password: [
                '',
                isNew ? Validators.required : []
            ],
            repeatPassword: [
                '',
                isNew ? [Validators.required, this.matchPasswordValidator()] : []
            ],
            faceUploadId: [null],
            faceUpload: [null]
        });

        this.form
            .get('faceUpload')
            ?.valueChanges
            ?.subscribe((value: UploadFile | null) => {
                this.form.get('faceUploadId')?.patchValue(value?.id);
            });
    }


    private isFormInvalid() {
        if (this.form.invalid) {
            Object.values(this.form.controls).forEach(control =>
                control.markAsDirty()
            );
            return true;
        }
        return false;
    }

    onCancel() {
        this.router.navigate(["user"]);
    }

    onSubmit() {
        if (this.isFormInvalid()) {
            this.toastService.showToastError(
                'Пожалуйста, заполните все обязательные поля'
            );
            return;
        }

        const saveOperation = this.userId ?
            this.userService.updateUser(this.userId, this.form.value)
            : this.userService.createUser(this.form.value);

        saveOperation.subscribe(() => {
            this.toastService.showToastSuccess(this.userId ? "Обновлен" : "Создан");
            this.router.navigate(["user"]);
        })
    }

    isNewUser(): boolean {
        return !this.userId;
    }

    matchPasswordValidator(): ValidatorFn {
        return (control: AbstractControl) => {
            if (!control.parent) return null;
            const password = control.parent.get('password')?.value;
            return control.value === password ? null : { passwordMismatch: true };
        };
    }
}
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-my-form',
  templateUrl: './my-form.component.html',
  styleUrls: ['./my-form.component.css']
})
export class MyFormComponent {
  readonly form = this.fb.group({
    names: this.fb.array([]),
    name: this.fb.control('', Validators.required)
  })

  get names() {
    return this.form.get('names') as FormArray;
  }
  listName: any = [];

  constructor(readonly fb: FormBuilder) {

  }

  ngOnInit() {
    this.addName()
  }

  addName() {
    this.names.push(new FormControl())
  }

  submit() {
    if (this.form?.get('name')?.valid) {
      const name = this.form.get('name')?.getRawValue()
      this.listName.push(name);
    }

    console.log('form', this.form)

    this.form.markAllAsTouched();
  }

  reset() {
    this.form.get('name')?.setValue('')
  }
}

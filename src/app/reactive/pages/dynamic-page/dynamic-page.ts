import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup,FormArray,ReactiveFormsModule, Validators, ValidatorFn } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'app-dynamic-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './dynamic-page.html',
})
export class DynamicPage {

  private formBuilder  = inject(FormBuilder);

  formUtils = FormUtils



  //Formulario

    myForm:FormGroup = this.formBuilder.group(
      {
        name:['', [Validators.required, Validators.minLength(3)]],
        favoriteGames: this.formBuilder.array(
          [
            ['Metal Gear', Validators.required],
            ['Super Mario Cart', Validators.required]

          ], Validators.minLength(2))
      }
    )

  //Controles individuales

    newFavorite = this.formBuilder.control('',[Validators.required])

  //Getter
    get favoriteGames(){
      return this.myForm.get('favoriteGames') as FormArray
    }

  //Methods

    addGame(newInput:string|null, validators:ValidatorFn[]=[]){

      this.favoriteGames.push(this.formBuilder.control(newInput ?? '', validators))
    }

    onAddToFavorites(){
      if(this.newFavorite.invalid) return;

      //Capturar el valor del input
        const newGame = this.newFavorite.value

        console.log(newGame)

      //Agregar elemento

        this.addGame(newGame, [Validators.required])

      //Resetear la caja de texto

      this.newFavorite.reset()

    }

    onDeleteFavorite(index: number){

      this.favoriteGames.removeAt(index)

    }

  onSubmit( ){
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched()
      return;
    }
    console.log(this.myForm.value)

  }


}

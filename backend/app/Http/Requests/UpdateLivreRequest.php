<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // PUT (modification complète) : tous les champs sont obligatoires ('required').
        // PATCH (modification partielle) : seuls les champs envoyés sont validés ('sometimes').
        $ruleType = $this->isMethod('put') ? 'required' : 'sometimes';

        return [
            'titre' => [$ruleType, 'string', 'max:255'],
            'auteur' => [$ruleType, 'string', 'max:150'],
            'prix' => [$ruleType, 'numeric', 'min:0'],
            'quantite' => [$ruleType, 'integer', 'min:0'],
        ];
    }
}
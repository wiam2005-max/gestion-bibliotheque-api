<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreLivreRequest;
use App\Http\Requests\UpdateLivreRequest;
use App\Http\Resources\LivreResource;
use App\Models\Livre;
use Illuminate\Http\JsonResponse;

class LivreController extends Controller
{
    // GET /api/livres — Consulter tous les livres
    public function index()
    {
        return LivreResource::collection(Livre::all());
    }

    // POST /api/livres — Ajouter un livre
    public function store(StoreLivreRequest $request): JsonResponse
    {
        $livre = Livre::create($request->validated());

        return (new LivreResource($livre))
            ->response()
            ->setStatusCode(201);
    }

    // GET /api/livres/{id} — Consulter un livre par son ID
    public function show(string $id): LivreResource|JsonResponse
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre introuvable.'], 404);
        }

        return new LivreResource($livre);
    }

    // PUT / PATCH /api/livres/{id} — Modifier un livre (complet ou partiel)
    public function update(UpdateLivreRequest $request, string $id): LivreResource|JsonResponse
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre introuvable.'], 404);
        }

        $livre->update($request->validated());

        return new LivreResource($livre);
    }

    // DELETE /api/livres/{id} — Supprimer un livre
    public function destroy(string $id): JsonResponse
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre introuvable.'], 404);
        }

        $livre->delete();

        return response()->json(['message' => 'Livre supprimé avec succès.'], 200);
    }
}
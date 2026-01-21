const { expect } = require('@playwright/test');
const { test } = require('../../fixtures/apiFixture');
const { PokemonService } = require('../../services/pokemonService');
const { faker } = require('@faker-js/faker');

test.describe('Pokémon API Tests', () => {
  test('Task 1: Validate Pikachu API Data', async ({ pokeApi }) => {
    const pokemonService = new PokemonService(pokeApi);

    const response = await pokemonService.getPokemon('pikachu');
    expect.soft(response.status()).toBe(200);

    const body = await response.json();

    expect.soft(body.name).toBe('pikachu');
    expect.soft(body.id).toBe(25);
    expect.soft(body.height).toBe(4);
    expect.soft(body.abilities.length).toBeGreaterThanOrEqual(2);
  });

  test('Task 2: Validate Type Info for a Random Pokémon (1–151)', async ({ pokeApi }) => {
    const pokemonService = new PokemonService(pokeApi);

    const randomId = Math.floor(Math.random() * 151) + 1; // 1..151
    const response = await pokemonService.getPokemon(randomId);

    expect.soft(response.status()).toBe(200);

    const body = await response.json();

    // At least one type should exist
    expect.soft(body.types.length).toBeGreaterThanOrEqual(1);

    // If it has 2 types, validate both exist
    if (body.types.length === 2) {
      expect.soft(body.types[0]?.type?.name).toBeTruthy();
      expect.soft(body.types[1]?.type?.name).toBeTruthy();
    }
  });

  test('Task 3: Validate Non-Existent Pokémon returns 404', async ({ pokeApi }) => {
    const pokemonService = new PokemonService(pokeApi);

    const fakeName = faker.word.sample().toLowerCase();
    console.log(`Generated Fake Pokémon Name: ${fakeName}`);

    const response = await pokemonService.getPokemon(fakeName);
    expect.soft(response.status()).toBe(404);
  });
});



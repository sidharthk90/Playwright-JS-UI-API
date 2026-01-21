class PokemonService {
    constructor(apiRequestContext) {
      this.api = apiRequestContext;
    }
  
    async getPokemon(nameOrId) {
      return await this.api.get(`pokemon/${nameOrId}`);
    }
  }
  
  module.exports = { PokemonService };
  
  
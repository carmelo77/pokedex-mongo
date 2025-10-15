import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';

import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { Pokemon } from './entities/pokemon.entity';
import { handleDBExceptions, buildSortObject, getSortableFields } from '../common/helpers';
import { PaginationDTO } from 'src/common/dto/pagination.dto';

@Injectable()
export class PokemonService {

  private defaultLimit: number;

  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>,
    configService: ConfigService
  ) {
    this.defaultLimit = configService.get<number>('defaultLimit')!;
  }

  async create(createPokemonDto: CreatePokemonDto) {
    try {
      const pokemon = await this.pokemonModel.create(createPokemonDto);
      return pokemon;
    } catch (error) {
      handleDBExceptions(error);
    }
  }

  findAll({ limit = this.defaultLimit, offset = 0, sort }: PaginationDTO) {
    
    const allowedFields = getSortableFields(this.pokemonModel);
    const sortObject = buildSortObject(sort, allowedFields, { no: 1 });

    return this.pokemonModel.find()
      .limit(limit)
      .skip(offset)
      .sort(sortObject);
  }

  async findOne(term: string) {
    
    let pokemon: Pokemon | null = null;

    if ( !isNaN(+term) ) {
      pokemon = await this.pokemonModel.findOne({ no: +term });
    }

    if (!pokemon && isValidObjectId(term)) {
      pokemon = await this.pokemonModel.findById(term);
    }
    
    if (!pokemon) {
      pokemon = await this.pokemonModel.findOne({ 
        name: { $regex: term, $options: 'i' }
      });
    }

    if (!pokemon) throw new NotFoundException(`Pokemon with ${term} not found`); 

    return pokemon;
  }

  async update(id: string, updatePokemonDto: UpdatePokemonDto) {
    try {
      const updatedPokemon = await this.pokemonModel.findByIdAndUpdate(
        id,
        updatePokemonDto,
        { new: true, runValidators: true }
      );

      if (!updatedPokemon) throw new NotFoundException(`Pokemon with ${id} not found`); 

      return updatedPokemon;
    } catch (error) {
      handleDBExceptions(error);
    }
  }

  async remove(id: string) {
    const { deletedCount } = await this.pokemonModel.deleteOne({ _id: id });

    if (deletedCount === 0) throw new NotFoundException(`Pokemon with ${id} not found`);

    return;
  }
}

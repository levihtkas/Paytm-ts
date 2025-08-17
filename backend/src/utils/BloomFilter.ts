import pkg from "bloom-filters";
const { BloomFilter } = pkg;

const bloom = new BloomFilter(1000,3);

export function addToBloom(username:string){
  bloom.add(username)
}

export function mightExist(username:string){
  return bloom.has(username)
}

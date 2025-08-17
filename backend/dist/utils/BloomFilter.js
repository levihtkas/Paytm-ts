import pkg from "bloom-filters";
const { BloomFilter } = pkg;
const bloom = new BloomFilter(1000, 3);
export function addToBloom(username) {
    bloom.add(username);
}
export function mightExist(username) {
    return bloom.has(username);
}
//# sourceMappingURL=BloomFilter.js.map
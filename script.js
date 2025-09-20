class HashMap{
    constructor(capacity = 6,threshold = 0.75){
        this.capacity = capacity;
        this.threshold = threshold;
        this.size = 0;
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
    }
    hash(key){
        key = key.toString();
        let hashcode = 0;
        const primenumber = 31;
        for(let i = 0; i < key.length; i++){
            hashcode = (hashcode * primenumber + key.charCodeAt(i)) % this.capacity;
        }
        return hashcode;
    }
    checkloadfactor(){
        const loadfactor = this.size / this.capacity;
        if(loadfactor > this.threshold){
            this.resize();
        }
    }
    resize(){
        const oldbucket = this.buckets;
        this.capacity *= 2;
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;
        for(let bucket of oldbucket){
            for(let [key , value] of bucket){
                this.set(key,value);
            }
        }
    }
    set(key,value){
        this.checkloadfactor();
        const index = this.hash(key);
        const bucket = this.buckets[index];
        for(let pair of bucket){
            if(pair[0] === key){
                pair[1] = value;
                return;
            }
        }
        bucket.push([key,value]);
        this.size++;

    }
    get(key){
        const index = this.hash(key);
        const bucket = this.buckets[index];
        for(let [k,v] of bucket){
            if(k === key) return v;
        }
        return null;
    }
    has(key){
        return this.get(key) !== null;
    }
    remove(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        

        this.buckets[index] = bucket.filter(([k, _]) => k !== key);

        if (bucket.length !== this.buckets[index].length) {
            this.size--;
            return true;
        }
        return false;
    }
    length(){
        return this.size;
    }
    clear(){
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;
    }
    keys(){
        const keysarr = [];
        for(let bucket of this.buckets){
            for(let [k,_] of bucket) keysarr.push(k);
        }
        return keysarr;
    }
    values(){
        const value = [];
        for(let bucket of this.buckets){
            for(let [_,v] of bucket) value.push(v);
        }
        return value;
    }
    entries(){
        const entry = [];
        for(let bucket of this.buckets){
            for(let [k,v] of bucket) entry.push([k,v]);
        }
        return entry;
    }

}
class HashSet{
    constructor(capacity = 6,threshold = 0.75){
        this.capacity = capacity;
        this.threshold = threshold;
        this.size = 0;
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
    }
    hash(key){
        key = key.toString();
        let hashcode = 0;
        const primenumber = 31;
        for(let i = 0; i < key.length; i++){
            hashcode = (hashcode * primenumber + key.charCodeAt(i)) % this.capacity;
        }
        return hashcode;
    }
    checkloadfactor(){
        const loadfactor = this.size / this.capacity;
        if(loadfactor > this.threshold){
            this.resize();
        }
    }
    resize(){
        const oldbucket = this.buckets;
        this.capacity *= 2;
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;
        for(let bucket of oldbucket){
            for(let key of bucket){
                this.set(key);
            }
        }
    }
    set(key){
        this.checkloadfactor();
        const index = this.hash(key);
        const bucket = this.buckets[index];
        for(let pair of bucket){
            if(pair === key) return;
        }
        bucket.push(key);
        this.size++;

    }
    has(key){
        const index = this.hash(key);
        const bucket = this.buckets[index];
        for(let k of bucket){
            if(k === key) return true;
        }
        return false;
    }
    
    remove(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        

        this.buckets[index] = bucket.filter((k) => k !== key);

        if (bucket.length !== this.buckets[index].length) {
            this.size--;
            return true;
        }
        return false;
    }
    length(){
        return this.size;
    }
    clear(){
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;
    }
    keys(){
        const keysarr = [];
        for(let bucket of this.buckets){
            for(let k of bucket) keysarr.push(k);
        }
        return keysarr;
    }
    
    

}
const test = new HashMap(8, 0.75); // capacity=8, threshold=0.75

 test.set('apple', 'red')
 test.set('banana', 'yellow')
 test.set('carrot', 'orange')
 test.set('dog', 'brown')
 test.set('elephant', 'gray')
 test.set('frog', 'green')
 test.set('grape', 'purple')
 test.set('hat', 'black')
 test.set('ice cream', 'white')
 test.set('jacket', 'blue')
 test.set('kite', 'pink')
 test.set('lion', 'golden')
 test.set('lion', 'gold')
 test.set('moon', 'silver');
 console.log(test.capacity)
 console.log(test.length())
 console.log(test.get('apple'));    // 'green'
console.log(test.has('banana'));   // true
console.log(test.has('unknown'));  // false

test.remove('carrot');             // true
console.log(test.length());        // 12 (after removal)
console.log(test.keys());          // all current keys
console.log(test.values());        // all current values
console.log(test.entries());       // [[key,value], ...]

 



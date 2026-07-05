const fs = require('fs');

const sampleRate = 44100;
const duration = 0.8; // seconds
const numSamples = Math.floor(sampleRate * duration);
const buffer = Buffer.alloc(44 + numSamples * 2);

buffer.write('RIFF', 0);
buffer.writeUInt32LE(36 + numSamples * 2, 4);
buffer.write('WAVE', 8);
buffer.write('fmt ', 12);
buffer.writeUInt32LE(16, 16); 
buffer.writeUInt16LE(1, 20);  
buffer.writeUInt16LE(1, 22);  
buffer.writeUInt32LE(sampleRate, 24); 
buffer.writeUInt32LE(sampleRate * 2, 28); 
buffer.writeUInt16LE(2, 32);  
buffer.writeUInt16LE(16, 34); 
buffer.write('data', 36);
buffer.writeUInt32LE(numSamples * 2, 40);

for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    
    // Series of pops
    let sample = 0;
    
    // First burst
    if (t > 0.05) sample += (Math.random() * 2 - 1) * 30000 * Math.exp(-(t - 0.05) * 40);
    if (t > 0.15) sample += (Math.random() * 2 - 1) * 32000 * Math.exp(-(t - 0.15) * 50);
    if (t > 0.3) sample += (Math.random() * 2 - 1) * 28000 * Math.exp(-(t - 0.3) * 60);
    if (t > 0.45) sample += (Math.random() * 2 - 1) * 32767 * Math.exp(-(t - 0.45) * 40);
    if (t > 0.55) sample += (Math.random() * 2 - 1) * 30000 * Math.exp(-(t - 0.55) * 50);

    sample = Math.max(-32768, Math.min(32767, sample)); 
    buffer.writeInt16LE(Math.floor(sample), 44 + i * 2);
}

fs.writeFileSync('public/firecracker.wav', buffer);
console.log('firecracker.wav created');

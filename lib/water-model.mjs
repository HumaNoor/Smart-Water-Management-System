export function waterLevel(initialLevel, inflowRate, time) {
  for (const [name, value] of Object.entries({initialLevel, inflowRate, time})) {
    if (!Number.isFinite(value)) throw new TypeError(name + " must be finite");
  }
  if (initialLevel < 0 || inflowRate < 0 || time < 0) throw new RangeError("Level, rate, and time must be non-negative");
  return initialLevel + inflowRate * time;
}
export function timeToFull(capacity, initialLevel, inflowRate) {
  if (![capacity, initialLevel, inflowRate].every(Number.isFinite)) throw new TypeError("Inputs must be finite");
  if (capacity <= 0 || initialLevel < 0 || inflowRate < 0) throw new RangeError("Invalid tank parameters");
  if (initialLevel >= capacity) return 0;
  if (inflowRate === 0) return Infinity;
  return (capacity - initialLevel) / inflowRate;
}
export function fillPercentage(capacity, level) {
  if (!Number.isFinite(capacity) || !Number.isFinite(level) || capacity <= 0 || level < 0) throw new RangeError("Invalid capacity or level");
  return Math.min(100, level / capacity * 100);
}
export function ivtConditions(initialLevel, rate, time, capacity) {
  if (![initialLevel, rate, time, capacity].every(Number.isFinite)) throw new TypeError("Inputs must be finite");
  if (time < 0 || rate < 0 || initialLevel < 0 || capacity <= 0) throw new RangeError("Invalid model parameters");
  const endLevel = waterLevel(initialLevel, rate, time);
  return {continuous: true, crossesCapacity: initialLevel <= capacity && endLevel >= capacity, endLevel};
}
export function advanceWaterLevel(currentLevel, inflowRate, elapsedSeconds, capacity) {
  if (![currentLevel, inflowRate, elapsedSeconds, capacity].every(Number.isFinite)) throw new TypeError("Simulation inputs must be finite");
  if (currentLevel < 0 || inflowRate < 0 || elapsedSeconds < 0 || capacity <= 0) throw new RangeError("Invalid simulation parameters");
  return Math.min(capacity, waterLevel(currentLevel, inflowRate, elapsedSeconds / 60));
}

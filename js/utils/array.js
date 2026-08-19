// Array and entity management utilities

export function removeDeadEntities(entities) {
  for (let i = entities.length - 1; i >= 0; i--) {
    if (entities[i].dead) {
      entities.splice(i, 1);
    }
  }
  return entities;
}

export function removeIf(array, predicate) {
  for (let i = array.length - 1; i >= 0; i--) {
    if (predicate(array[i], i)) {
      array.splice(i, 1);
    }
  }
  return array;
}

export function updateEntities(entities, game, deltaTime, ...args) {
  for (const entity of entities) {
    entity.update(deltaTime, ...args);
  }
}

export function updateAndClean(entities, game, deltaTime, onRemove = null, ...args) {
  for (let i = entities.length - 1; i >= 0; i--) {
    const entity = entities[i];
    entity.update(deltaTime, ...args);

    if (entity.dead) {
      if (onRemove) {
        onRemove(entity);
      }
      entities.splice(i, 1);
    }
  }
}

export function findEntity(entities, predicate) {
  return entities.find(predicate);
}

export function filterEntities(entities, predicate) {
  return entities.filter(predicate);
}

export function mapEntities(entities, mapper) {
  return entities.map(mapper);
}

export function clearEntities(entities) {
  entities.length = 0;
  return entities;
}

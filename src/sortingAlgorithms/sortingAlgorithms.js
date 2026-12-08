
export function getMergeSortAnimations(array) {
  const animations = [];

  if (array.length <= 1) return animations;

  const auxiliaryArray = array.slice();

  mergeSortHelper(
    array,
    0,
    array.length - 1,
    auxiliaryArray,
    animations
  );

  return animations;
}

function mergeSortHelper(
  mainArray,
  startIdx,
  endIdx,
  auxiliaryArray,
  animations
) {
  if (startIdx >= endIdx) return;

  const middleIdx = Math.floor((startIdx + endIdx) / 2);

  mergeSortHelper(
    auxiliaryArray,
    startIdx,
    middleIdx,
    mainArray,
    animations
  );

  mergeSortHelper(
    auxiliaryArray,
    middleIdx + 1,
    endIdx,
    mainArray,
    animations
  );

  doMerge(
    mainArray,
    startIdx,
    middleIdx,
    endIdx,
    auxiliaryArray,
    animations
  );
}

function doMerge(
  mainArray,
  startIdx,
  middleIdx,
  endIdx,
  auxiliaryArray,
  animations
) {
  let k = startIdx;
  let i = startIdx;
  let j = middleIdx + 1;

  while (i <= middleIdx && j <= endIdx) {
    pushComparison(animations,i,j);

    if (auxiliaryArray[i] <= auxiliaryArray[j]) {
      pushOverwrite(animations,k,auxiliaryArray[i]);
      mainArray[k++] = auxiliaryArray[i++];
    } else {
      pushOverwrite(animations,k,auxiliaryArray[j]);
      mainArray[k++] = auxiliaryArray[j++];
    }
  }

  while (i <= middleIdx) {
    pushOverwrite(animations,k,auxiliaryArray[i]);
    mainArray[k++] = auxiliaryArray[i++];
  }

  while (j <= endIdx) {
    pushOverwrite(animations,k,auxiliaryArray[j]);
    mainArray[k++] = auxiliaryArray[j++];
  }
}

function pushComparison(animations, i, j) {
  animations.push({
    type:'compare',
    indices:[i,j]
  });
}

function pushOverwrite(animations, index, value) {
  animations.push({
    type:'overwrite',
    index:index,
    value:value
  });
}

export function getQuickSortAnimations(array) {
  const animations = [];
  const arr = array.slice();

  function quickSort(low, high) {
    if (low >= high) return;

    const pivot = arr[high];
    let partitionIndex = low;

    for (let j = low; j < high; j++) {
      pushComparison(animations, j, high);
      if (arr[j] <= pivot) {
        if (partitionIndex !== j) {
          [arr[partitionIndex], arr[j]] = [arr[j], arr[partitionIndex]];
          pushOverwrite(animations, partitionIndex, arr[partitionIndex]);
          pushOverwrite(animations, j, arr[j]);
        }
        partitionIndex++;
      }
    }

    if (partitionIndex !== high) {
      [arr[partitionIndex], arr[high]] = [arr[high], arr[partitionIndex]];
      pushOverwrite(animations, partitionIndex, arr[partitionIndex]);
      pushOverwrite(animations, high, arr[high]);
    }

    quickSort(low, partitionIndex - 1);
    quickSort(partitionIndex + 1, high);
  }

  quickSort(0, arr.length - 1);
  return animations;
}

export function getBubbleSortAnimations(array) {
  const animations = [];
  const arr = array.slice();

  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      pushComparison(animations, j, j + 1);
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        pushOverwrite(animations, j, arr[j]);
        pushOverwrite(animations, j + 1, arr[j + 1]);
      }
    }
  }

  return animations;
}

export function getHeapSortAnimations(array) {
  const animations = [];
  const arr = array.slice();

  function heapify(size, root) {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    if (left < size) {
      pushComparison(animations, largest, left);
      if (arr[left] > arr[largest]) largest = left;
    }
    if (right < size) {
      pushComparison(animations, largest, right);
      if (arr[right] > arr[largest]) largest = right;
    }

    if (largest !== root) {
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      pushOverwrite(animations, root, arr[root]);
      pushOverwrite(animations, largest, arr[largest]);
      heapify(size, largest);
    }
  }

  for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
    heapify(arr.length, i);
  }
  for (let i = arr.length - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    pushOverwrite(animations, 0, arr[0]);
    pushOverwrite(animations, i, arr[i]);
    heapify(i, 0);
  }

  return animations;
}


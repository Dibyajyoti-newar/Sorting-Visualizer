
import React from 'react';
import './SortingVisualizer.css';
import {getMergeSortAnimations,getQuickSortAnimations,getHeapSortAnimations,getBubbleSortAnimations} from '../sortingAlgorithms/sortingAlgorithms';
const ANIMATION_SPEED_MS=10;
const PRIMARY_COLOR = 'turquoise';
const SECONDARY_COLOR='red'

export default class SortingVisualizer extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      array: [],
    };
  }

  componentDidMount() {
    this.resetArray();
  }

  resetArray() {
    const array = [];

    for (let i = 0; i < 100; i++) {
      array.push(randomIntFromInterval(5, 500));
    }

    this.setState({ array });
  }



animateSorting(animations) {
  const arrayBars = document.getElementsByClassName('array-bar');

  for (let i = 0; i < animations.length; i++) {
    const animation = animations[i];

    if (animation.type === 'compare') {
      const [barOneIdx, barTwoIdx] = animation.indices;

      setTimeout(() => {
        arrayBars[barOneIdx].style.backgroundColor = SECONDARY_COLOR;
        arrayBars[barTwoIdx].style.backgroundColor = SECONDARY_COLOR;
      }, i * ANIMATION_SPEED_MS);

      setTimeout(() => {
        arrayBars[barOneIdx].style.backgroundColor = PRIMARY_COLOR;
        arrayBars[barTwoIdx].style.backgroundColor = PRIMARY_COLOR;
      }, (i + 1) * ANIMATION_SPEED_MS);

    } else if (animation.type === 'overwrite') {
      const { index, value } = animation;

      setTimeout(() => {
        arrayBars[index].style.height = `${value}px`;
      }, i * ANIMATION_SPEED_MS);
    }
  }
}



  
mergeSort() {
  const animations = getMergeSortAnimations(this.state.array);
  this.animateSorting(animations);
}

quickSort(){
  const animations=getQuickSortAnimations(this.state.array);
  this.animateSorting(animations);
}

heapSort(){
  const animations=getHeapSortAnimations(this.state.array);
  this.animateSorting(animations);
}

bubbleSort(){
  const animations=getBubbleSortAnimations(this.state.array);
  this.animateSorting(animations);
}

  render() {
    const { array } = this.state;

    return (
      <div>
        <div className="array-container">
        {array.map((value, idx) => (
          <div
            className="array-bar"
            key={idx}
            style={{
              backgroundColor: PRIMARY_COLOR,
              height: `${value}px`,
            }}
          />
        ))}
      </div>
      <div className="controls">
        <button onClick={()=>this.resetArray()}> Generate New Array</button>

        <button onClick={()=>this.mergeSort()}>Merge Sort</button>

        <button onClick={()=>this.quickSort()}>Quick Sort</button>

        <button onClick={()=>this.heapSort()}>Heap Sort</button>

        <button onClick={()=>this.bubbleSort()}>Bubble Sort</button>

      </div>
      </div>
    );
  }
}

function randomIntFromInterval(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

//----------------------------------Code wars---------------------------------------------------------------//

//7 kyu
//Sum of Array Averages
//JavaScript:
function sumAverage(arrays){
  let total = 0;
  
  for(const arr of arrays){
    const sum = arr.reduce((acc, n)=> acc + n, 0);
    const avg = sum/arr.length;
    total += avg;
  }
  
  return total;
}


//8 kyu
//Pythagorean Triple
//JavaScript:
function isPythagoreanTriple(integers) {
  const sortedArr = integers.sort((a, b)=> a-b);
  const a = sortedArr[0];
  const b = sortedArr[1];
  const c = sortedArr[2];
  return a*a + b*b === c*c
}


//7 kyu
//Some Circles
//JavaScript:
function sumCircles(...diameters) {
  const pi = Math.PI;
  const areaTotal = diameters.reduce((sum, d)=>{
    const r = d/2;
    const area = pi*r*r;
    return sum + area;
  },0);
   const roundedOff = Math.round(areaTotal);
  return `We have this much circle: ${roundedOff}`;
}



//8 kyu
//Find the Slope
//JavaScript:
function slope(points){
  const [a,b,c,d] = points;
  
  const x1 = a;
  const y1 = b;
  const x2 = c;
  const y2 = d;
  
  if (x2 -x1 === 0){
    return "undefined";
  }
  
  const slope = (y2-y1)/(x2-x1);
  return String(slope);
}



//8 kyu
//Get the mean of an array
//JavaScript:
function getAverage(marks) {
  const sum = marks.reduce((total, x) => total + x, 0);
  return Math.floor(sum / marks.length);
}


//8 kyu
//How good are you really?
//JavaScript:
function betterThanAverage(classPoints, yourPoints) {
  const sum =  classPoints.reduce((total, score)=> total + score, 0);
  const average = (sum + yourPoints)/(classPoints.length + 1);
  return yourPoints > average;
}


//8 kyu
//Twice as old
//JavaScript:
function twiceAsOld(dadYearsOld, sonYearsOld) {
  return Math.abs(dadYearsOld - 2*sonYearsOld);
}



//8 kyu
//Total amount of points
//JavaScript:
function points(games) {
  
  let total = 0;

  for (let i = 0; i < games.length; i++) {
    let score = games[i].split(":");

    let x = Number(score[0]);
    let y = Number(score[1]);

    if (x > y) {
      total += 3;
    } else if (x === y) {
      total += 1;
    }
  };

    return total;
}

//8 kyu
//Neutralisation
//JavaScript:
function neutralise(s1, s2) {
  let newString = '';
  for(let i=0;i<s1.length;i++){
    if(s1[i] === s2[i]){
      newString += s1[i];
    }
    else{
      newString += 0;
    }
  }
  
  return newString;
}


//8 kyu
//A wolf in sheep's clothing
//JavaScript:
function warnTheSheep(queue) {
  let closeWolf = queue.lastIndexOf("wolf") === queue.length - 1;
if(closeWolf === true){
  return "Pls go away and stop eating my sheep";
}
  for(let i = 0; i<queue.length; i++){
    if(queue[i] === "wolf" && closeWolf !== true){
      let number = queue.length - (i+1);
      return `Oi! Sheep number ${number}! You are about to be eaten by a wolf!`
    }
  }
  
};

//8 kyu
//Quadrants
//JavaScript:
function quadrant(x, y) {
  if(x > 0 && y > 0){
    return 1;
  } else if (x < 0 && y > 0){
    return 2;
  } else if (x < 0 && y < 0){
    return 3;
  } else if (x > 0 && y < 0){
    return 4;
  }
};

//8 kyu
//Flick Switch
//JavaScript:
function flickSwitch(arr){
  let yes = true;
  const final = [];
  for(let w of arr){
    if (w === "flick"){
      yes = !yes;
    }
    final.push(yes);
  }
  return final;
}

//8 kyu
//Calculate average
//JavaScript:
function findAverage(array) {
  if (array.length === 0) {
    return 0;
  }

  let sum = 0;

  for (let i = 0; i < array.length; i++) {
    sum = sum + array[i];
  }
  return sum / array.length;
}

//8 kyu
//The Feast of Many Beasts
//JavaScript:
function feast(beast, dish) {
  const beastFirst = beast[0];
  const beastLast = beast[beast.length - 1];
  const dishFirst = dish[0];
  const dishLast = dish[dish.length - 1];
  return beastFirst === dishFirst && beastLast === dishLast;
}

//8 kyu
//Online RPG: player to qualifying stage?
//JavaScript:
function playerRankUp (points) {
  if(points >= 100){
    return "Well done! You have advanced to the qualifying stage. Win 2 out of your next 3 games to rank up.";
  } else {
    return false;
    }
}


//7 kyu
//Find the calculation type
//JavaScript:
function calcType(a, b, res) {
  if (a + b === res) return "addition";
  if (a - b === res) return "subtraction";
  if (a * b === res) return "multiplication";
  return "division";
  }

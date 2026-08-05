
let moves = []; 

const hanoi = ( n, from, to, aux )=>{

    if (n === 0) {
        return;
    }

    hanoi(n - 1, from, aux, to);

    moves.push({fromTower: from, toTower: to});

    hanoi(n - 1, aux, to, from);
}

const animation = () => {
    if (moves.length === 0) return; 

    const currentMove = moves.shift(); 
    
    const fromElement = document.getElementById("tower-" + currentMove.fromTower);
    const toElement = document.getElementById("tower-" + currentMove.toTower);
    const diskToMove = fromElement.firstElementChild; 

    const moveX = toElement.getBoundingClientRect().left - fromElement.getBoundingClientRect().left;
    
    diskToMove.style.setProperty('--move-x', moveX + 'px');
    
    diskToMove.classList.add('animate-jump');

    setTimeout(() => {
        toElement.prepend(diskToMove);
        diskToMove.classList.remove('animate-jump'); 

        diskToMove.style.removeProperty('--move-x');
        setTimeout(animation, 200); 
    }, 800); 
}


document.getElementById('startBtn').addEventListener('click', () => {
    if (moves.length > 0) return; 
        hanoi(3, 'a', 'c', 'b');
    animation(); 
});

document.getElementById('resetBtn').addEventListener('click', () => {
    moves = []; 
    
    const towerA = document.getElementById('tower-a');
    const disk1 = document.getElementById('disk1');
    const disk2 = document.getElementById('disk2');
    const disk3 = document.getElementById('disk3');
    
    disk1.classList.remove('animate-jump');
    disk2.classList.remove('animate-jump');
    disk3.classList.remove('animate-jump');
    
    towerA.prepend(disk3);
    towerA.prepend(disk2);
    towerA.prepend(disk1);
});
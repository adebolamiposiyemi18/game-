function rockBtn(){
    var rock = "./rock.jpeg"
    document.getElementById("image").src = rock

 var images = [
    "./rock.jpeg",
    "./scissor.jpeg",
    "./paper.jpeg"
 ]
 var randomImage = Math.floor(Math.random() * 3);
 
 document.getElementById("randomimg").src = images[randomImage]

  if(images[randomImage] === "./paper.jpeg"){
    document.getElementById("result").innerHTML = "Computer Wins!";
}
 else if(images[randomImage] === "./rock.jpeg"){
    document.getElementById("result").innerHTML = "It's a Draw!"
  }
else if (images[randomImage] === "./scissor.jpeg"){
    document.getElementById("result").innerHTML = "You Win!"
  }
}
function scissorsBtn(){
    var scissor = "./scissor.jpeg"
document.getElementById("image").src =  scissor

 var images = [
    "./rock.jpeg",
    "./scissor.jpeg",
    "./paper.jpeg"
 ]
 var randomImage = Math.floor(Math.random() * 3);
 document.getElementById("randomimg").src = images[randomImage]

  if (images[randomImage] === "./scissor.jpeg"){
    document.getElementById("result").innerHTML = "It's a Draw!"
  }
 else if(images[randomImage] === "./paper.jpeg"){
    document.getElementById("result").innerHTML = "You Win!";
}
  else if(images[randomImage] === "./rock.jpeg"){
    document.getElementById("result").innerHTML = "Computer Wins!"
  }
}

function paperBtn(){
    var paper = "./paper.jpeg"
document.getElementById("image").src = paper
 var images = [
    "./rock.jpeg",
    "./scissor.jpeg",
    "./paper.jpeg"
 ]
 var randomImage = Math.floor(Math.random() * 3);

 document.getElementById("randomimg").src = images[randomImage]

  if(images[randomImage] === "./paper.jpeg"){
    document.getElementById("result").innerHTML = "It's a Draw!";
  }
  else if(images[randomImage] === "./rock.jpeg"){
    document.getElementById("result").innerHTML = "You Win!"
  }
  else if (images[randomImage] === "./scissor.jpeg"){
    document.getElementById("result").innerHTML = "Computer Wins!"
  }
 }

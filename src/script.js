function handleClick() {
      let fruit = document.getElementById("fruit").value.toLowerCase();
      let resultText = "";

      switch(fruit) {
        case "mango":
          resultText = "Mango → Rich in Vitamin A & C";
          break;
        case "orange":
          resultText = "Orange → High in Vitamin C";
          break;
        case "banana":
          resultText = "Banana → Contains Vitamin B6";
          break;
        case "apple":
          resultText = "Apple → Provides Vitamin C & K";
          break;
        case "grape":
          resultText = "Grape → Contains Vitamin C & K";
          break;
        case "papaya":
          resultText = "Papaya → Rich in Vitamin A & C";
          break;
        default:
          resultText = "Sorry! Vitamin info not available for this fruit.";
      }

      document.getElementById("result").innerHTML = resultText;
    }
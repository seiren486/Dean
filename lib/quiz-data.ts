export interface QuizData {
  id: number;
  word: string;
  image: string;
  backgroundColor: string;
}

export const quizItems: QuizData[] = [
  { id: 1, word: "Apple", image: "/images/apple.png", backgroundColor: "#ffcdd2" },
  { id: 2, word: "Bus", image: "/images/bus.png", backgroundColor: "#e1bee7" },
  { id: 3, word: "Dog", image: "/images/dog.png", backgroundColor: "#c8e6c9" },
  { id: 4, word: "Cat", image: "/images/cat.png", backgroundColor: "#bbdefb" },
  { id: 5, word: "Ball", image: "/images/ball.png", backgroundColor: "#fff9c4" },
  { id: 6, word: "Car", image: "/images/car.png", backgroundColor: "#ffe0b2" },
  { id: 7, word: "Bear", image: "/images/bear.png", backgroundColor: "#b2dfdb" },
  { id: 8, word: "Star", image: "/images/star.png", backgroundColor: "#f8bbd9" },
  { id: 9, word: "Tree", image: "/images/tree.png", backgroundColor: "#b3e5fc" },
  { id: 10, word: "Fish", image: "/images/fish.png", backgroundColor: "#f48fb1" },
];

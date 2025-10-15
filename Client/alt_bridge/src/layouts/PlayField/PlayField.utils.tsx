import type { PlayersData, CardCount } from "../../types/gameStates";
import { Box, ButtonGroup, Button, Backdrop, Typography } from "@mui/material";
import { styles } from "./PlayField.style";
import type { Card } from "../../types/gameStates";
import { useUserStore } from "../../store/useUserStore";
import { useEffect, useState } from "react";

// const username = useUserStore.getState().username;

// export const oponentsCard = (
//   playerName: string,
//   cardCountArr: CardCount[],
//   playersData: PlayersData[],
//   permissionToShowCard: boolean,
//   endRound: boolean
// ) => {
//   if (!permissionToShowCard) {
//     const index = cardCountArr.findIndex((p) => p.name === playerName);
//     if (index === -1) return null;
//     return (
//       <Box sx={styles.oponentField}>
//         {[...Array(cardCountArr[index].cardCount)].map((_, i) => (
//           <Box sx={styles.oponentCard} key={i}></Box>
//         ))}
//       </Box>
//     );
//   }

//   if (endRound && permissionToShowCard) {
//     const index = playersData.findIndex((p) => p.name === playerName);
//     const hand = playersData[index].hand;
//     return (
//       <Box sx={styles.oponentField}>
//         {hand.map((card, index) => {
//           return (
//             <Box sx={styles.showedOponentCard} key={index}>
//               <Typography
//                 sx={{
//                   ...styles.showedOponentCard.cardValue,
//                   color: cardColor(card.suit),
//                 }}
//               >
//                 {card.value + card.suit}
//               </Typography>
//             </Box>
//           );
//         })}
//       </Box>
//     );
//   }
// };

export const oponentsCard = (
  playerName: string,
  cardCountArr: CardCount[],
  playersData: PlayersData[],
  permissionToShowCard: boolean,
  endRound: boolean
) => {
  const renderFan = (
    count: number,
    cards?: { value: string; suit: string }[]
  ) => {
    if (count === 0) return null;

    // Обчислення кроку кута та обмеження до 120°
    let stepAngle = count >= 10 ? 10 : 15;
    let totalAngle = (count - 1) * stepAngle;
    if (totalAngle > 120) stepAngle = 120 / (count - 1);

    const middle = (count - 1) / 2;

    return (
      <Box sx={{ ...styles.oponentField, position: "relative", height: 200 }}>
        {Array.from({ length: count }).map((_, i) => {
          const offset = i - middle; // від центру
          const angle = offset * stepAngle;

          return (
            <Box
              key={i}
              sx={{
                ...styles.oponentCard,
                bgcolor: permissionToShowCard ? "#FFFF" : "gray",
                position: "absolute",
                left: "50%",
                bottom: 0,
                transform: `translateX(-50%) rotate(${angle}deg)`,
                transformOrigin: "bottom center",
              }}
            >
              {cards && cards[i] && (
                <Typography
                  sx={{
                    ...styles.showedOponentCard.cardValue,
                    color: cardColor(cards[i].suit),
                  }}
                >
                  {cards[i].value + cards[i].suit}
                </Typography>
              )}
            </Box>
          );
        })}
      </Box>
    );
  };

  if (!permissionToShowCard) {
    const index = cardCountArr.findIndex((p) => p.name === playerName);
    if (index === -1) return null;
    return renderFan(cardCountArr[index].cardCount);
  }

  if (endRound && permissionToShowCard) {
    const index = playersData.findIndex((p) => p.name === playerName);
    if (index === -1) return null;
    const hand = playersData[index].hand;
    return renderFan(hand.length, hand);
  }

  return null;
};

export const cardColor = (suit: string) => {
  return suit === "♦" || suit === "♥" ? "red" : "black";
};

export const handleSetCards = (
  card: Card,
  setSelectedCards: React.Dispatch<React.SetStateAction<Card[]>>
) => {
  setSelectedCards((prev) => {
    if (prev.length === 0) return [card];

    const first = prev[0];
    const last = prev[prev.length - 1];
    const isAlreadySelected = prev.includes(card);
    const isLastSelected = last === card;

    // Якщо вже вибрана ця карта
    if (isAlreadySelected) {
      return isLastSelected ? prev.filter((c) => c !== card) : prev;
    }

    const sixMode = first.value === "6";
    const isCardSix = card.value === "6";
    const isCardJ = card.value === "J";
    const hasJ = prev.some((c) => c.value === "J");
    const hasNonSixNonJ = prev.some((c) => c.value !== "6" && c.value !== "J");
    const lastIsSix = last.value === "6";

    if (!sixMode) {
      // Звичайний режим — всі карти мають бути з однаковим значенням
      return card.value === first.value ? [...prev, card] : prev;
    }

    // --- Six mode ---

    // Якщо вже є J — дозволяємо лише J
    if (hasJ) return isCardJ ? [...prev, card] : prev;

    // Не можна додати 6 після не-шістки (окрім J)
    if (isCardSix && hasNonSixNonJ) return prev;

    // Додаємо 6, якщо можна
    if (isCardSix) return [...prev, card];

    // Дозволити J після 6
    if (lastIsSix && isCardJ) return [...prev, card];

    // Дозволити карту з тією ж мастю після 6
    if (lastIsSix && card.suit === last.suit) return [...prev, card];

    // Якщо вже додано не-шістку (окрім J) — дозволяємо лише карти з тим же значенням
    if (hasNonSixNonJ) {
      const nonSixValue = prev.find(
        (c) => c.value !== "6" && c.value !== "J"
      )?.value;
      return card.value === nonSixValue ? [...prev, card] : prev;
    }

    return prev;
  });
};

interface HandleCardClickParams {
  selectedCards: Card[];
  board: Card[];
  // myName: string;
  firstMove: string;
  jackSuit: string;
  distribute8ToAll: boolean;
  setSelectedCards: React.Dispatch<React.SetStateAction<Card[]>>;
  setJackSuit: React.Dispatch<React.SetStateAction<string>>;
  setFirstMove: React.Dispatch<React.SetStateAction<string>>;
  setDistribute8ToAll: React.Dispatch<React.SetStateAction<boolean>>;
  socket: any;
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

export const handleCardMove = ({
  selectedCards,
  board,
  firstMove,
  jackSuit,
  distribute8ToAll,
  setSelectedCards,
  setJackSuit,
  setFirstMove,
  setDistribute8ToAll,
  socket,
  setActive,
}: HandleCardClickParams) => {
  if (!selectedCards[0]) return;

  const boardTopCard = board.at(-1);
  const selectedTopCard = selectedCards[0];
  if (!boardTopCard) return console.log("На дошці ще нема карти");

  const { suit: boardSuit, value: boardValue } = boardTopCard;
  const { suit: selectedSuit, value: selectedValue } = selectedTopCard;

  const makeMove = (firstMoveCard = "", jackSuitValue = jackSuit) => {
    socket.emit("playerMove", {
      // lobbyID,
      move: selectedCards,
      // whoMoved: myName,
      conditionFor8: distribute8ToAll,
      firstMoveCard,
      jackSuit: jackSuitValue,
    });

    // setBoardCards((prev) => [...prev, ...selectedCard].slice(-4));
    // setMyCards((prev) => prev.filter((c) => !selectedCard.includes(c)));
    setSelectedCards([]);

    setJackSuit("");
    setFirstMove("");
  };

  // --- Перший хід ---
  if (firstMove === useUserStore.getState().username) {
    const isSameSuitOrValue =
      selectedSuit === boardSuit || selectedValue === boardValue;

    if (boardValue === "6" && isSameSuitOrValue) makeMove();
    else if (boardValue === "7" && selectedValue === "7") makeMove();
    else if (boardValue === "8" && selectedValue === "8") {
      makeMove(boardValue);
      setDistribute8ToAll(false);
    } else if (boardValue === "A" && selectedValue === "A") {
      makeMove(boardValue);
      setDistribute8ToAll(false);
    } else if (boardValue === "J" && selectedValue === "J" && jackSuit !== "") {
      makeMove();
      setActive("");
    } else if (boardValue === selectedValue) makeMove();
    else console.log("❌ Першим ходом можна класти тільки 7");

    return;
  }

  // --- Не перший хід ---
  if (
    selectedCards.some((c) => c.value === "6") &&
    selectedCards.some((c) => c.value === "J")
  ) {
    if (jackSuit !== "") {
      makeMove();
      setActive("");
      return;
    }
  }

  if (selectedValue === "J") {
    if (jackSuit !== "") makeMove();
    else console.log("❌ Спочатку обери масть для валета");
    return;
  }

  if (selectedSuit === boardSuit || selectedValue === boardValue) makeMove();
  else console.log("❌ Не можна класти цю карту", firstMove);
};

export const eightChoise = (
  selectedCards: Card[],
  firstMove: string,
  board: Card[],
  setDistribute8ToAll: React.Dispatch<React.SetStateAction<boolean>>
) => {
  const username = useUserStore((state) => state.username);
  const choiceButtons = (
    <ButtonGroup sx={styles.buttonGroup}>
      <Button onClick={() => setDistribute8ToAll(false)}>All to next</Button>
      <Button onClick={() => setDistribute8ToAll(true)}>For everyone</Button>
    </ButtonGroup>
  );

  const a = selectedCards.filter((card) => card.value === "8").length > 1;
  const b = selectedCards.filter((card) => card.value === "8").length > 0;

  if (firstMove === username && board.at(-1)?.value === "8" && b) {
    console.log("Player name", username);
    console.log("firstMove", firstMove);
    return choiceButtons;
  }

  if (a) {
    console.log("виконався варік а");
    return choiceButtons;
  }
};

interface JackChoiceProps {
  selectedCards: Card[];
  setJackSuit: React.Dispatch<React.SetStateAction<string>>;
}

// export const JackChoice: React.FC<JackChoiceProps> = ({
//   selectedCards,
//   setJackSuit,
// }) => {
//   const [active, setActive] = useState<string>("");

//   // Скидаємо активну масть при анмаунті
//   useEffect(() => {
//     return () => {
//       setActive("");
//     };
//   }, []);

//   const suits = [
//     { symbol: "♥", color: "red" },
//     { symbol: "♠", color: "black" },
//     { symbol: "♦", color: "red" },
//     { symbol: "♣", color: "black" },
//   ];

//   const hasJack = selectedCards.some((card) => card.value === "J");

//   if (!hasJack) return null;

//   return (
//     <ButtonGroup sx={styles.buttonGroup}>
//       {suits.map(({ symbol, color }) => (
//         <Button
//           key={symbol}
//           onClick={() => {
//             setJackSuit(symbol);
//             setActive(symbol);
//           }}
//         >
//           <span
//             style={{
//               color,
//               fontSize: "23px",
//               transform: active === symbol ? "scale(1.5)" : "scale(1)",
//               transition: "transform 0.3s ease-in-out",
//             }}
//           >
//             {symbol}
//           </span>
//         </Button>
//       ))}
//     </ButtonGroup>
//   );
// };

export const jackChoise = (
  selectedCards: Card[],
  jackSuit: string,
  setJackSuit: React.Dispatch<React.SetStateAction<string>>
) => {
  const suitButtons = (
    <ButtonGroup sx={styles.buttonGroup}>
      <Button
        sx={{
          ...styles.buttonGroup.button,
        }}
        onClick={() => {
          setJackSuit("♥");
        }}
      >
        <span
          style={{
            color: "red",
            fontSize: "23px",
            transform: jackSuit === "♥" ? "scale(1.5)" : "scale(1)",
            transition: "transform 0.3s ease-in-out",
          }}
        >
          ♥
        </span>
      </Button>
      <Button
        sx={styles.buttonGroup.button}
        onClick={() => {
          setJackSuit("♠");
        }}
      >
        <span
          style={{
            color: "black",
            fontSize: "23px",
            transform: jackSuit === "♠" ? "scale(1.5)" : "scale(1)",
            transition: "transform 0.3s ease-in-out",
          }}
        >
          ♠
        </span>
      </Button>
      <Button
        sx={styles.buttonGroup.button}
        onClick={() => {
          setJackSuit("♦");
        }}
      >
        <span
          style={{
            color: "red",
            fontSize: "23px",
            transform: jackSuit === "♦" ? "scale(1.5)" : "scale(1)",
            transition: "transform 0.3s ease-in-out",
          }}
        >
          ♦
        </span>
      </Button>
      <Button
        sx={styles.buttonGroup.button}
        onClick={() => {
          setJackSuit("♣");
        }}
      >
        <span
          style={{
            color: "black",
            fontSize: "23px",
            transform: jackSuit === "♣" ? "scale(1.5)" : "scale(1)",
            transition: "transform 0.3s ease-in-out",
          }}
        >
          ♣
        </span>
      </Button>
    </ButtonGroup>
  );

  const a = selectedCards.filter((card) => card.value === "J").length > 0;

  if (a) {
    return suitButtons;
  }
};

export const jackChoiseFirstMove = (
  socket: any,
  selectedCards: Card[],
  setShowJackButtons: React.Dispatch<React.SetStateAction<boolean>>,
  jackSuit: string,
  setJackSuit: React.Dispatch<React.SetStateAction<string>>
) => {
  // const [active, setActive] = useState<string>("");
  const a = selectedCards.filter((card) => card.value === "J").length > 0;
  if (a) {
    return (
      <ButtonGroup sx={styles.buttonGroup}>
        <Button
          variant="text"
          color="inherit"
          sx={styles.buttonGroup.button}
          onClick={() => {
            setJackSuit("♥");
          }}
        >
          <span
            style={{
              color: "red",
              fontSize: "23px",
              transform: jackSuit === "♥" ? "scale(1.5)" : "scale(1)",
              transition: "transform 0.3s ease-in-out",
            }}
          >
            ♥
          </span>
        </Button>
        <Button
          sx={styles.buttonGroup.button}
          onClick={() => {
            setJackSuit("♠");
          }}
        >
          <span
            style={{
              color: "black",
              fontSize: "23px",
              transform: jackSuit === "♠" ? "scale(1.5)" : "scale(1)",
              transition: "transform 0.3s ease-in-out",
            }}
          >
            ♠
          </span>
        </Button>
        <Button
          sx={styles.buttonGroup.button}
          onClick={() => {
            setJackSuit("♦");
          }}
        >
          <span
            style={{
              color: "red",
              fontSize: "23px",
              transform: jackSuit === "♦" ? "scale(1.5)" : "scale(1)",
              transition: "transform 0.3s ease-in-out",
            }}
          >
            ♦
          </span>
        </Button>
        <Button
          sx={styles.buttonGroup.button}
          onClick={() => {
            setJackSuit("♣");
          }}
        >
          <span
            style={{
              color: "black",
              fontSize: "23px",
              transform: jackSuit === "♣" ? "scale(1.5)" : "scale(1)",
              transition: "transform 0.3s ease-in-out",
            }}
          >
            ♣
          </span>
        </Button>
      </ButtonGroup>
    );
  } else {
    return (
      <ButtonGroup color="inherit" sx={styles.buttonGroup}>
        <Button
          color="inherit"
          sx={styles.buttonGroup.button}
          onClick={() => {
            socket?.emit("firstMoveSetJackSuit", "♥");
            setShowJackButtons(false);
          }}
        >
          <span
            style={{
              color: "red",
              fontSize: "23px",
              transform: jackSuit === "♥" ? "scale(1.5)" : "scale(1)",
              transition: "transform 0.3s ease-in-out",
            }}
          >
            ♥
          </span>
        </Button>
        <Button
          sx={styles.buttonGroup.button}
          onClick={() => {
            socket?.emit("firstMoveSetJackSuit", "♠");
            setShowJackButtons(false);
          }}
        >
          <span
            style={{
              color: "black",
              fontSize: "23px",
              transform: jackSuit === "♠" ? "scale(1.5)" : "scale(1)",
              transition: "transform 0.3s ease-in-out",
            }}
          >
            ♠
          </span>
        </Button>
        <Button
          sx={styles.buttonGroup.button}
          onClick={() => {
            socket?.emit("firstMoveSetJackSuit", "♦");
            setShowJackButtons(false);
          }}
        >
          <span
            style={{
              color: "red",
              fontSize: "23px",
              transform: jackSuit === "♦" ? "scale(1.5)" : "scale(1)",
              transition: "transform 0.3s ease-in-out",
            }}
          >
            ♦
          </span>
        </Button>
        <Button
          sx={styles.buttonGroup.button}
          onClick={() => {
            socket?.emit("firstMoveSetJackSuit", "♣");
            setShowJackButtons(false);
          }}
        >
          <span
            style={{
              color: "black",
              fontSize: "23px",
              transform: jackSuit === "♣" ? "scale(1.5)" : "scale(1)",
              transition: "transform 0.3s ease-in-out",
            }}
          >
            ♣
          </span>
        </Button>
      </ButtonGroup>
    );
  }
};

export const skipMove = (
  permissionToPass: boolean,
  socket: any,
  setPermissionToPass: React.Dispatch<React.SetStateAction<boolean>>
) => {
  if (permissionToPass) {
    return (
      <>
        <Button
          sx={styles.skipButton}
          onClick={() => {
            socket.emit("skipMove");
            setPermissionToPass(false);
          }}
        >
          Skip
        </Button>
      </>
    );
  }
};

export const leaveGame = (
  socket: any,
  open: boolean,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
) => {
  return (
    <Backdrop sx={styles.backdrop} open={open} onClick={() => setOpen(false)}>
      <Box sx={styles.modal}></Box>
    </Backdrop>
  );
};

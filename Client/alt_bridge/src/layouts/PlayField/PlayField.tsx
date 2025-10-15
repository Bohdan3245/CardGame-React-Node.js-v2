import { styles } from "./PlayField.style";
import type { Member } from "../../store/useLobbyStore";
import {
  Box,
  Typography,
  IconButton,
  Backdrop,
  Button,
  Table,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  TableContainer,
} from "@mui/material";
import { tableCellClasses } from "@mui/material/TableCell";
import { styled } from "@mui/material/styles";
import { useLobbyStore } from "../../store/useLobbyStore";
import { useUserStore } from "../../store/useUserStore";
import { useEffect, useState, useRef } from "react";
import { getSocket } from "../../socket/socket";
import { useNavigate } from "react-router-dom";
import type { Card, CardCount, PlayersData } from "../../types/gameStates";
import {
  oponentsCard,
  cardColor,
  handleSetCards,
  handleCardMove,
  eightChoise,
  jackChoise,
  skipMove,
  jackChoiseFirstMove,
  leaveGame,
} from "./PlayField.utils";
import LogoutIcon from "@mui/icons-material/Logout";
// import { JackChoice } from "./PlayField.utils";..

// import { useState } from "react";
export const PlayField = () => {
  const socket = getSocket();
  const navigate = useNavigate();
  // const playerNum = useLobbyStore.getState().playerNumber;

  const pp = [
    "player2Container",
    "player3Container",
    "player4Container",
    "player5Container",
  ];

  const [position, setPosition] = useState<string[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [board, setBoard] = useState<Card[]>([]);
  const [whoIsMove, setWhoIsMove] = useState<string>("");
  const [countPlayersCards, setCountPlayersCards] = useState<CardCount[]>([]);
  const [firstMove, setFirstMove] = useState<string>("");
  const [jackSuit, setJackSuit] = useState<string>("");

  const [distribute8ToAll, setDistribute8ToAll] = useState<boolean>(false);
  //for showing cards to all in the end of round
  const [endRound, setEndRound] = useState<boolean>(false);
  const [playersData, setPlayersData] = useState<PlayersData[]>([]);
  const [permissionToShowCard, setPermissionToShowCard] =
    useState<boolean>(false);

  const [permissionToPass, setPermissionToPass] = useState<boolean>(false);

  const [selectedCards, setSelectedCards] = useState<Card[]>([]);

  const [showJackButtons, setShowJackButtons] = useState(false);
  const [open, setOpen] = useState(false);

  const [playerNum, setPlayerNum] = useState<number>(2);

  const [roundNumber, setRoundNumber] = useState<number>(0);
  const [finishGame, setFinishGame] = useState<boolean>(false);
  const [loserList, setLoserList] = useState<string[]>([]);

  const [readyButtonActive, setReadyButtonActive] = useState<boolean>(false);

  const [openResultModul, setOpenResultModule] = useState<boolean>(false);
  const [active, setActive] = useState<string>("");

  const resetLobby = useLobbyStore((state) => state.resetLobby);

  const setLobbyID = useLobbyStore((state) => state.setLobbyID);
  const setLobbyAdmin = useLobbyStore((state) => state.setLobbyAdmin);
  const setLobbyMembers = useLobbyStore((state) => state.setLobbyMembers);
  const setIsLobbyExist = useLobbyStore((state) => state.setIsLobbyExist);
  const username = useUserStore.getState().username;

  useEffect(() => {
    socket?.emit("game");
  }, []);

  useEffect(() => {
    socket?.on("message", (msg) => {
      console.log(msg);
    });
  });

  useEffect(() => {
    if (
      firstMove === useUserStore.getState().username &&
      board.at(-1)?.value === "J"
    ) {
      setShowJackButtons(true);
    }
  }, [board]);

  useEffect(() => {
    const setPermission = (permission: boolean) => {
      setPermissionToPass(permission);
    };
    socket?.on("permissionToPass", setPermission);
    return () => {
      socket?.on("permissionToPass", setPermission);
    };
  });

  useEffect(() => {
    const setPose = (arr: string[], playerNumber: number) => {
      setPlayerNum(playerNumber);
      let myIndex = arr.indexOf(useUserStore.getState().username);
      let pos = [...arr.slice(myIndex), ...arr.slice(0, myIndex)];
      setPosition(pos);
    };

    socket?.on("setPosition", setPose);
    return () => {
      socket?.off("setPosition", setPose);
    };
  });

  useEffect(() => {
    const setGameState = (data: {
      hand: Card[];
      whoIsMove: string;
      board: Card[];
      countPlayersCards: CardCount[];
      firstMove: string;
    }) => {
      setCards(data.hand);
      setBoard(data.board);
      setWhoIsMove(data.whoIsMove);
      setCountPlayersCards(data.countPlayersCards);
      setFirstMove(data.firstMove);
      setShowJackButtons(false);
      //   console.log(data.hand);
      //   console.log(data.board);
      //   console.log(data.whoIsMove);
      //   console.log(data.countPlayersCards);
      //   console.log(data.firstMove);
    };
    socket?.on("gameState", setGameState);
    return () => {
      socket?.on("gameState", setGameState);
    };
  });

  useEffect(() => {
    const handleLobbyData = (data: {
      lobbyID: string;
      lobbyAdmin: string;
      lobbyMembers: Member[];
    }) => {
      setLobbyID(data.lobbyID);
      setLobbyAdmin(data.lobbyAdmin);
      setLobbyMembers(data.lobbyMembers);
      setIsLobbyExist(true);
      console.log("виповнилось в playField");
    };

    socket?.on("setLobbyData", handleLobbyData);

    return () => {
      socket?.off("setLobbyData", handleLobbyData);
    };
  }, [socket]);

  useEffect(() => {
    const handleData = (data: {
      board: Card[];
      endRound: boolean;
      playersData: PlayersData[];
      whoIsMove: string;
      countPlayersCards: CardCount[];
      numberOfRound: number;
      finishGame: boolean;
      loserList: string[];
    }) => {
      setBoard(data.board);
      setPlayersData(data.playersData);
      setWhoIsMove(data.whoIsMove);
      setCountPlayersCards(data.countPlayersCards);
      setRoundNumber(data.numberOfRound);
      setLoserList(data.loserList);
      setPermissionToShowCard(true);
      setEndRound(data.endRound);
      setTimeout(() => {
        setOpenResultModule(true);
      }, 3000);
    };

    socket?.on("endRound", handleData);

    return () => {
      socket?.off("endRound", handleData);
    };
  });

  useEffect(() => {
    const roundRestarted = (bool: boolean) => {
      setEndRound(bool);
      setOpenResultModule(false);
      setPermissionToShowCard(false);
      setReadyButtonActive(false);
    };

    socket?.on("roundRestarted", roundRestarted);
    return () => {
      socket?.off("roundRestarted", roundRestarted);
    };
  });

  useEffect(() => {
    const editReadyStatus = (
      statusList: {
        name: string;
        readyStatus: boolean;
      }[]
    ) => {
      console.log(statusList);
      setPlayersData((prevPlayers) =>
        prevPlayers.map((player) => {
          const match = statusList.find((s) => s.name === player.name);
          return match ? { ...player, readyStatus: match.readyStatus } : player;
        })
      );
    };

    socket?.on("readyToStartNewRuondStatus", editReadyStatus);
    return () => {
      socket?.off("readyToStartNewRuondStatus", editReadyStatus);
    };
  });

  // table
  function createData(
    name: string,
    roundPoints: string,
    currentPoints: number,
    losses: number,
    readyStatus: boolean
  ) {
    return { name, roundPoints, currentPoints, losses, readyStatus };
  }

  const createRows = (playersData: PlayersData[]) => {
    let rows: any = [];
    playersData.forEach((player) => {
      const playerRow = createData(
        player.name,
        player.howManyPointsAdd,
        player.points,
        player.countOfGameLose,
        player.readyStatus
      );
      rows.push(playerRow);
    });

    return rows;
  };

  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    setRows(createRows(playersData));
  }, [playersData]);

  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.common.black,
      // color: theme.palette.common.white,
      color: "#fffdfdff",
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  }));

  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    "&:nth-of-type(odd)": {
      backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    "&:last-child td, &:last-child th": {
      // BorderBottom: "1px solid #3e1010ff",
    },
  }));

  //Плавний скрол карт
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollAmount = useRef(0);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let isScrolling = false;

    const smoothScroll = () => {
      if (!container) return;
      if (Math.abs(scrollAmount.current) < 0.5) {
        scrollAmount.current = 0;
        isScrolling = false;
        return;
      }

      container.scrollLeft += scrollAmount.current * 0.2; // швидкість
      scrollAmount.current *= 0.8; // плавне загасання

      requestAnimationFrame(smoothScroll);
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      scrollAmount.current += e.deltaY;
      if (!isScrolling) {
        isScrolling = true;
        requestAnimationFrame(smoothScroll);
      }
    };

    container.addEventListener("wheel", onWheel, { passive: false });
    return () => container.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <Box sx={styles.container}>
      <Box sx={styles.pl1Container}>
        {/*  */}
        {selectedCards.length == 0 &&
          (() => skipMove(permissionToPass, socket, setPermissionToPass))()}

        {(() =>
          eightChoise(selectedCards, firstMove, board, setDistribute8ToAll))()}

        {firstMove != username &&
          (() => jackChoise(selectedCards, jackSuit, setJackSuit))()}

        {/* {firstMove !== username && (
          <JackChoice selectedCards={selectedCards} setJackSuit={setJackSuit} />
        )} */}
        <>
          {showJackButtons &&
            jackChoiseFirstMove(
              socket,
              selectedCards,
              setShowJackButtons,
              jackSuit,
              setJackSuit
            )}
        </>

        {/*  */}

        <Box ref={scrollRef} sx={styles.player1}>
          {cards.map((card, index) => {
            let isSelected: boolean = selectedCards.includes(card);
            return (
              <Box
                sx={{
                  ...styles.card,
                  border: isSelected ? "3px solid #41e92fff" : null,
                }}
                key={index}
                onClick={() => {
                  if (whoIsMove === useUserStore.getState().username) {
                    handleSetCards(card, setSelectedCards);
                  }
                }}
              >
                {card.value === "J" ? (
                  <Typography sx={{ ...styles.JcardCenter, color: "black" }}>
                    J
                  </Typography>
                ) : (
                  <>
                    <Typography
                      sx={{ ...styles.cardValue1, color: cardColor(card.suit) }}
                    >
                      {card.value + card.suit}
                    </Typography>
                    <Typography
                      sx={{ ...styles.cardValue2, color: cardColor(card.suit) }}
                    >
                      {card.value + card.suit}
                    </Typography>
                  </>
                )}
              </Box>
            );
          })}
        </Box>
      </Box>

      <Box sx={styles.positionContainer}>
        {position
          .filter((name: string) => name != useUserStore.getState().username)
          .map((player, index) => {
            return (
              <Box
                sx={{
                  ...styles[playerNum][pp[index]],
                  ...styles.playerContainer,
                }}
                key={index}
              >
                <Typography
                  sx={{ color: whoIsMove == player ? "#bef126ff" : "white" }}
                >
                  {player}
                </Typography>

                {oponentsCard(
                  player,
                  countPlayersCards,
                  playersData,
                  permissionToShowCard,
                  endRound
                )}
              </Box>
            );
          })}
      </Box>

      <Box sx={styles.fieldContainer}>
        <Box sx={styles.board}>
          {board.map((card, index) => {
            return (
              <Box
                sx={styles.cardOnBoard}
                key={index}
                onClick={() => {
                  handleCardMove({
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
                  });
                  setPermissionToPass(false);
                }}
              >
                {card.value === "J" ? (
                  <>
                    <Typography
                      sx={{ ...styles.JcardSuit1, color: cardColor(card.suit) }}
                    >
                      {card.suit}
                    </Typography>

                    <Typography sx={{ ...styles.JcardCenter, color: "black" }}>
                      J
                    </Typography>

                    <Typography
                      sx={{ ...styles.JcardSuit2, color: cardColor(card.suit) }}
                    >
                      {card.suit}
                    </Typography>
                  </>
                ) : (
                  <>
                    <Typography
                      sx={{ ...styles.cardValue1, color: cardColor(card.suit) }}
                    >
                      {card.value + card.suit}
                    </Typography>
                    <Typography
                      sx={{ ...styles.cardValue2, color: cardColor(card.suit) }}
                    >
                      {card.value + card.suit}
                    </Typography>
                  </>
                )}
              </Box>
            );
          })}
        </Box>

        <Box sx={styles.deck} onClick={() => socket?.emit("getOneCard")}></Box>
      </Box>

      <IconButton
        sx={styles.exitButton}
        onClick={() => {
          setOpen(true);
        }}
      >
        <LogoutIcon sx={{ color: "#FFFF" }} />
      </IconButton>

      <Backdrop sx={styles.backdrop} open={open} onClick={() => setOpen(false)}>
        <Box sx={styles.modal}>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography sx={styles.modalTittle}>
              Are you sure you want to leave?
            </Typography>
            <Typography sx={styles.modalTittleSmall}>
              you will not be able to rejoin the game.
            </Typography>
          </Box>
          <Box sx={styles.modalButtonBox}>
            <Button
              sx={styles.modalButton}
              onClick={() => {
                socket?.emit("leaveGame");
                navigate("/play");
                resetLobby();
              }}
            >
              Yes
            </Button>
            <Button sx={styles.modalButton}>No</Button>
          </Box>
        </Box>
      </Backdrop>

      <Backdrop sx={styles.endRoundBackdrop} open={openResultModul}>
        <Box sx={styles.endRoundModal}>
          <Typography sx={styles.endRoundModal.tittle}>
            Result of {roundNumber} round.
          </Typography>

          <Box sx={styles.endRoundModal.playerBox}>
            <Table sx={{ minWidth: 500 }} aria-label="customized table">
              <TableHead>
                <TableRow>
                  <StyledTableCell
                    align="center"
                    sx={{
                      bgcolor: "#2B7A78 !important",
                      borderTopLeftRadius: "15px",
                    }}
                  >
                    Players
                  </StyledTableCell>
                  <StyledTableCell
                    align="center"
                    sx={{ bgcolor: "#2B7A78 !important" }}
                  >
                    Round Points
                  </StyledTableCell>
                  <StyledTableCell
                    align="center"
                    sx={{ bgcolor: "#2B7A78 !important" }}
                  >
                    Curent Points
                  </StyledTableCell>
                  <StyledTableCell
                    align="center"
                    sx={{
                      bgcolor: "#2B7A78 !important",
                      borderTopRightRadius: "15px",
                    }}
                  >
                    Losses
                  </StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row: any) => (
                  <StyledTableRow key={row.name}>
                    <StyledTableCell component="th" scope="row" align="center">
                      <Typography
                        sx={{
                          color: row.readyStatus ? "#42ce2cff" : null,
                        }}
                      >
                        {row.name}
                      </Typography>
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      {row.roundPoints}
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      {row.currentPoints}
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      {row.losses}
                    </StyledTableCell>
                  </StyledTableRow>
                ))}
              </TableBody>
            </Table>
          </Box>

          <Button
            sx={{
              ...styles.endRoundModal.button,
              bgcolor: readyButtonActive ? "#2B7A78" : null,
            }}
            onClick={() => {
              socket?.emit("readyToStartNewRound");
              readyButtonActive
                ? setReadyButtonActive(false)
                : setReadyButtonActive(true);
            }}
          >
            Ready
          </Button>
        </Box>
      </Backdrop>
    </Box>
  );
};

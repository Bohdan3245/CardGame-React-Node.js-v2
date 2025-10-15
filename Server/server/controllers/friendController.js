const User = require("../models/user");

const {
  onlineUserByName,
  onlineUserBySocketID,
} = require("../config/onlineUsersStorage");

const { getIO } = require("../config/socket");
const io = getIO();

async function findFriend(username, accOwner) {
  console.log("пошук друга", username);

  const existingUser = await User.findOne({ username }); // не забувай ставити {} в методі .findOne()
  console.log(existingUser);
  if (!existingUser) {
    return {
      status: 400,
      body: { message: "A user with that name doesn't exist." },
    };
  }

  const checkExistingReq = existingUser.friendRequest.includes(accOwner);
  const checkExistingFriend = existingUser.friendList.includes(accOwner);

  if (checkExistingReq) {
    return {
      status: 200,
      body: {
        message: "You have already sent a friend request.",
        button: false,
      },
    };
  } else if (checkExistingFriend) {
    return {
      status: 200,
      body: { message: "You are friends.", button: false },
    };
  } else if (existingUser.username === accOwner) {
    return {
      status: 200,
      body: { message: "You are trying to find yourself.", button: false },
    };
  } else if (existingUser) {
    return {
      status: 200,
      body: {
        button: true,
        username: existingUser.username,
        avatarURL: existingUser.avatarURL,
      },
    };
  }
}

async function friendRequest(accOwner, friendName) {
  const toUser = await User.findOne({ username: friendName });
  const fromUser = await User.findOne({ username: accOwner });
  if (!toUser) {
    return {
      status: 400,
      body: { message: "No user with that name exists." },
    };
  }
  if (fromUser.friendRequest.includes(toUser._id)) {
    return {
      status: 200,
      body: { message: "This user has already sent you friend request." },
    };
  }

  if (toUser.friendRequest.includes(fromUser._id)) {
    return {
      status: 200,
      body: { message: "You have already sent friend request." },
    };
  }

  //Перевірка того, кому надсилають запит, чи є в списку запитів на дружбу ім'я того кто надіслав заявку

  //Перевірка того, кому надсилають запит, чи є в списку друзів ім'я того кто надіслав заявку
  else if (toUser.friendList.includes(fromUser._id)) {
    return {
      status: 200,
      body: { message: "You are friends." },
    };
  } else {
    await User.updateOne(
      { username: friendName },
      { $push: { friendRequest: fromUser._id } }
    );

    console.log(
      `"\x1b[36m${accOwner}\x1b[0m" sent a friend request to: "\x1b[36m${friendName}\x1b[0m"`
    );

    return { status: 200, body: { message: "Friend request sent" } };
  }
}

async function acceptDeclinRequest(accOwner, friend, answer) {
  const accOwnerInfo = await User.findOne({ username: accOwner });
  const friendInfo = await User.findOne({ username: friend });

  console.log("accOwner info: ", accOwnerInfo._id);
  console.log("friend info: ", friendInfo._id);
  if (answer) {
    await User.updateOne(
      { username: accOwner },
      {
        $push: { friendList: friendInfo._id },
        $pull: { friendRequest: friendInfo._id },
      }
    );

    await User.updateOne(
      { username: friend },
      { $push: { friendList: accOwnerInfo._id } }
    );

    console.log(
      `"\x1b[36m${accOwner}\x1b[0m" and "\x1b[36m${friend}\x1b[0m" now friends.`
    );
    //відправити статус онлайн якшо друг, від якого ти прийняв запит, в онлайні

    if (onlineUserByName.get(friend)) {
      //відправити другу, заявку якого прийняв, статус онлайн
      io.to(onlineUserByName.get(friend)).emit("onlineStatusOfFriend", {
        friendName: accOwner,
        socketID: onlineUserByName.get(accOwner),
        onlineStatus: true,
      });

      // і собі в список відправити шо цей друг зараз онлайн
      io.to(onlineUserByName.get(accOwner)).emit("onlineStatusOfFriend", {
        friendName: friend,
        socketID: onlineUserByName.get(friend),
        onlineStatus: true,
      });
    }

    return {
      status: 200,
      body: { message: "User successfully added to friend list." },
    };
  } else {
    await User.updateOne(
      { username: accOwner },
      { $pull: { friendRequest: friendInfo._id } }
    );
    console.log(
      `"\x1b[36m${accOwner}\x1b[0m" decline "\x1b[36m${friend}\x1b[0m" friends request.`
    );
    return {
      status: 200,
      body: { message: "Friend request successfully declined." },
    };
  }
}

async function getFriendList(accOwner) {
  let friendLiist = await User.findOne({ username: accOwner })
    .select("friendList")
    .populate("friendList", "username avatarURL");
  console.log(friendLiist.friendList);
  console.log("ONLINE USERS", onlineUserByName);

  const list = friendLiist.friendList.map((user) => ({
    ...user.toObject(),
    onlineStatus: onlineUserByName.has(user.username),
  }));

  console.log(list);
  return {
    status: 200,
    body: list,
  };
}

async function removeFriend(accOwner, friend, id) {
  const accown = await User.findOne({ username: accOwner });
  await User.updateOne(
    { username: accOwner },
    {
      $pull: { friendList: id },
    }
  );

  await User.updateOne(
    { username: friend },
    {
      $pull: { friendList: accown._id },
    }
  );
  console.log(
    `"\x1b[36m${accOwner}\x1b[0m" and "\x1b[36m${friend}\x1b[0m" are no longer friends.`
  );
  return {
    status: 200,
    body: {
      message: `User ${friend} was successfully removed from the friend list`,
    },
  };
}

async function checkFriendRequest(username) {
  const userReuestList = await User.findOne({ username: username })
    .select("friendRequest")
    .populate("friendRequest", "username avatarURL");

  return {
    status: 200,
    body: { requestList: userReuestList },
  };
}

//приймає масив імен користувача, і повертає масив об'єктів з іменами і їх socket.id
// async function getNameAndSocketID(arr) {
//   let arrOfObj = [];
//   for (let i = 0; i < arr.length; i++) {
//     const nameSocket = await User.findOne({ username: arr[i] });
//     arrOfObj.push({
//       friendName: nameSocket.username,
//       socketID: nameSocket.socketID,
//       onlineStatus: false,
//     });
//   }
//   return arrOfObj;
// }

module.exports = {
  findFriend,
  friendRequest,
  acceptDeclinRequest,
  getFriendList,
  removeFriend,
  checkFriendRequest,
};

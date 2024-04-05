export const initialState = {
  isNightModeToggled: false,
  isThirdPersonModeClick: false,
  laptop: {
    open: false,
    hovered: false,
  },

  portugalSticker: {
    hovered: false,
  },
  sportsSticker: {
    hovered: false,
  },
  travelSticker: {
    hovered: false,
  },
  musicSticker: {
    hovered: false,
  },
  phone: {
    on: false,
    hovered: false,
  },
  postit: {
    on: false,
    hovered: false,
  },
};

export const reducer = (state, action) => {
  switch (action.type) {
    // Office stuff
    case "laptopHoverAction":
      return {
        ...state,
        laptop: {
          open: state.laptop.open,
          hovered: true,
        },
      };
    case "laptopNotHoverAction":
      return {
        ...state,
        laptop: {
          open: state.laptop.open,
          hovered: false,
        },
      };
    case "laptopOpenAction":
      return {
        ...state,
        laptop: {
          open: !state.laptop.open,
        },
      };

    case "phoneHoverAction":
      return {
        ...state,
        phone: {
          on: state.phone.on,
          hovered: true,
        },
      };
    case "phoneNotHoverAction":
      return {
        ...state,
        phone: {
          on: state.phone.on,
          hovered: false,
        },
      };

    case "phoneOnAction": {
      return {
        ...state,
        phone: {
          on: true,
        },
      };
    }

    case "postitAction": {
      return {
        ...state,
        postit: {
          on: true,
        },
      };
    }

    case "postitHoverAction":
      return {
        ...state,
        postit: {
          hovered: true,
        },
      };
    case "postitNotHoverAction":
      return {
        ...state,
        postit: {
          hovered: false,
        },
      };

    // General stuff
    case "toggleNightMode":
      return {
        ...state,
        isNightModeToggled: true,
      };

    case "toggleDayMode":
      return {
        ...state,
        isNightModeToggled: false,
      };

    case "toggleGameMode":
      return {
        ...state,
        isThirdPersonModeClick: !state.isThirdPersonModeClick,
      };
    default:
      break;
  }
};

export const initialState = {
    isNightModeToggled: false,
    isThirdPersonModeClick: false,
    laptop: {
        open: false,
        hovered: false,
    },
    lampLight: {
        on: true,
        hovered: true,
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
                    hovered: true,
                },
            };
        case "laptopNotHoverAction":
            return {
                ...state,
                laptop: {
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

        case "lampLightHoverAction":
            return {
                ...state,
                lampLight: {
                    hovered: true,
                },
            };
        case "lampLightNotHoverAction":
            return {
                ...state,
                lampLight: {
                    hovered: false,
                },
            };

        case "lampLightAction": {
            return {
                ...state,
                lampLight: {
                    on: !state.lampLight.on,
                },
            };
        }

        case "portugalStickerHoverAction":
            return {
                ...state,
                portugalSticker: {
                    hovered: true,
                },
            };

        case "portugalStickerNotHoverAction":
            return {
                ...state,
                portugalSticker: {
                    hovered: false,
                },
            };

        case "sportsStickerHoverAction":
            return {
                ...state,
                sportsSticker: {
                    hovered: true,
                },
            };
        case "sportsStickerNotHoverAction":
            return {
                ...state,
                sportsSticker: {
                    hovered: false,
                },
            };
        case "travelStickerHoverAction":
            return {
                ...state,
                travelSticker: {
                    hovered: true,
                },
            };
        case "travelStickerNotHoverAction":
            return {
                ...state,
                travelSticker: {
                    hovered: false,
                },
            };

        case "musicStickerHoverAction":
            return {
                ...state,
                musicSticker: {
                    hovered: true,
                },
            };

        case "musicStickerNotHoverAction":
            return {
                ...state,
                musicSticker: {
                    hovered: false,
                },
            };

        case "phoneHoverAction":
            return {
                ...state,
                phone: {
                    hovered: true,
                },
            };
        case "phoneNotHoverAction":
            return {
                ...state,
                phone: {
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
        case "toggleNightDayMode":
            return {
                ...state,
                isNightModeToggled: !state.isNightModeToggled,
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
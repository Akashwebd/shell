const initialState = [
  // {
  //   id: 1,
  //   type: "apple",
  //   description: "Dummy Description",
  //   amount: 460,
  //   status: "pending",
  //   url: null,
  // },
];

const requestReducer = (state = initialState, action) => {
  switch (action.type) {
    case "add_reimbursement":
      return [...state, action.body];
    case "approve": {
      const { id } = action.body;
      return state.map((item, index) => {
        if (item.id == id) {
          return {
            ...item,
            status: "approved",
          };
        }
        return item;
      });
    }
    case "reject": {
      const { id } = action.body;
      return state.map((item, index) => {
        if (item.id == id) {
          return {
            ...item,
            status: "rejected",
          };
        }
        return item;
      });
    }

    case "remove_image": {
      const { id } = action.body;
      return state.map((item, index) => {
        if (item.id == id) {
          return {
            ...item,
            url: null,
          };
        }
        return item;
      });
    }
    default:
      return state;
  }
};

export default requestReducer;

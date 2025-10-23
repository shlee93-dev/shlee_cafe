export const common = {
    state: () => ({
      popState: false,
      progressState: false
    }),
    getters: {
      popState (state) {
        return state.popState
      },
      progressState (state) {
        return state.progressState
      }
    },
    mutations: {
      popStateChange (state, flag) {
        state.popState = flag
      },
      progressStateChange (state, flag) {
        state.progressState = flag
      }
    },
    actions: {
    //   incrementIfOddOnRootSum(state, commit, rootState) {
    //     if ((state.count + rootState.count) % 2 === 1) {
    //       commit("increment");
    //     }
    //   }
    }
  };
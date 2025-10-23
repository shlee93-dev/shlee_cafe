import axios from "axios";
axios.defaults.baseURL = "http://localhost:3000"

export const list = {
    state: () => ({ 
      questList: [],
      freeList: [],
      detailBoard: {},
      paging:{}
    }),
    mutations: {
      setQuestList(state, data) {
        state.questList = data
      },
      detailBoard (state, data) {
        state.detailBoard = data
      },
      setFreeList(state, data) {
        state.freeList = data
      },
      postQuestList(state, data) {
        state.questList.push(data)
      },
      putQuestList(state, data) {
        state.questList.forEach(x => {
            if(x.id === data.id) {
              x = data
            }
        })
      },
      deleteQuestList(state, data) {
        state.questList = state.questList.filter((x) => x.id !== data )
      }
    },
    actions: {
      async fetchDataList({ commit }, paging) {
        try {
          let pagingInfo = `?`
          if (paging?.searchType) {
            pagingInfo = pagingInfo + `${paging.searchType}=${paging.searchContent}&`
          }
          if (paging) {
            pagingInfo = pagingInfo + `_page=${paging.pIndex}&_sort=boardNo&_per_page=${paging.pCount}`
          } else {
            pagingInfo = ``
          }
          const response = await axios.get(`/boards${pagingInfo}`)
          let list 
          if(response.data.items) {
            list = response.data.data 
            const pageObj = JSON.parse(sessionStorage.getItem('pageInfo'))
            pageObj.pTotal = response.data.items
            sessionStorage.setItem('pageInfo', JSON.stringify(pageObj))
          } else {
            list = response.data
          }          
          commit('setQuestList', list)
          commit('setFreeList', [])
        } catch (error) {
          console.error('Error fetching data', error)
        }
      },
      async detailBoardList ({ commit }, id) {
        try {
          const response = await axios.get(`/boards/${id}`)
          commit('detailBoard', response.data)
        } catch (error) {
          console.error('Error detail data', error)
        }
      },
      async postDataToList({ state,commit }, obj) {
        try {
          console.log(obj)
          const res = await axios.post('/boards', obj)
          commit('postQuestList', res.data)
        } catch (error) {
          console.error('Error post data', error)
        }
      },
      async putDataToList({ state,commit }, obj) {
        try {
          const res = await axios.put(`/boards/${obj.id}`, obj)
          commit('putQuestList', res.data)
        } catch (error) {
          console.error('Error put data', error)
        }
      },
      async deleteDataToList({ state,commit }, id) {
        try {
          const res = await axios.delete(`/boards/${id}`)
          commit('deleteQuestList', res.data)
        } catch (error) {
          console.error('Error delete data', error)
        }
      }
    },
    getters: {
      getQuestList(state) {
        return state.questList
      },
      getFreeList(state) {
        return state.freeList
      },
      getDetailBoard(state) {
        return state.detailBoard
      }
    }
  };
   
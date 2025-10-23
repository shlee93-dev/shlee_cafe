import { createStore } from "vuex";
import { common } from "@/store/modules/common";
import { list } from "@/store/modules/list";

export default createStore({
  modules: { list, common }
});
 
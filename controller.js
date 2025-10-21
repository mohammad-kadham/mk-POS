
import * as model from "./model";
import view from "./view";

export const init = async () => {
    console.log('init started');

    view.adBtnHandler((action) => {
        console.log('action from controller', action);
        model.setCurrentPage(action);
    


    });

    view.searchHandler((name) => {
        model.loadbyName(name);
        view.renderProductsList(model.state.products);
    });

}

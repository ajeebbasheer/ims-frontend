import React, { Component } from "react";
import { Grid, Loader } from "semantic-ui-react";
import { Route, Redirect, Switch } from "react-router-dom";
import { connect } from "react-redux";
import { ToastContainer } from "react-toastify";
import MainHeader from "./components/mainHeader";
import DemoAPI from "./components/demoAPI";
import Home from "./components/home";
import Batch from "./components/batch";
import Batches from "./components/batches";
import Enquiries from "./components/enquiries";
import Students from "./components/students";
import Accounts from "./components/accounts";
import NotFound from "./components/common/notFound";
import BirdView from "./components/birdView";
import AddBranchForm from "./components/forms/addBranchForm";
import AddBatchForm from "./components/forms/addBatchForm";
import AddStudentForm from "./components/forms/addStudentForm";
import AddTypeForm from "./components/forms/addTypeForm";
import "./App.css";
import "react-toastify/dist/ReactToastify.css";

class App extends Component {
  render() {
    // return <DemoAPI />;
    console.log("StoreReady..", this.props.storeReady);
    if (!this.props.storeReady) {
      console.log("Loading..", this.props.storeReady);
      return null;
    }

    return (
      <React.Fragment>
        <ToastContainer />
        <div id="outer-container">
          <MainHeader />
          <main className="top-padding" id="page-wrap">
            <Grid padded={true} columns="two">
              <Grid.Column width="1"></Grid.Column>
              <Grid.Column width="14">
                {/* <DemoAPI /> */}
                <Switch>
                  <Route path="/home" component={Home}></Route>
                  <Route path="/batches/:id" component={Batch}></Route>
                  <Route path="/batches" component={Batches}></Route>
                  <Route path="/enquiries" component={Enquiries}></Route>
                  <Route
                    path="/students/:batch"
                    component={AddStudentForm}
                  ></Route>
                  <Route path="/students" component={Students}></Route>
                  <Route path="/accounts" component={Accounts}></Route>
                  <Route
                    path="/birdview/addbranch"
                    component={AddBranchForm}
                  ></Route>
                  <Route
                    path="/birdview/addbatch"
                    component={AddBatchForm}
                  ></Route>
                  <Route
                    path="/birdview/addtype"
                    component={AddTypeForm}
                  ></Route>
                  <Route path="/birdview" component={BirdView}></Route>
                  <Route path="/not-found" component={NotFound}></Route>
                  <Redirect from="/" exact to="/home" />
                  <Redirect to="/home" />
                </Switch>
              </Grid.Column>
            </Grid>
          </main>
        </div>
      </React.Fragment>
    );
  }
}

// this is how we can get store details. In this case, this.props.branches will have the required data.
const mapStateToProps = (state) => {
  return {
    storeReady: state.entities.branches.storeReady,
  };
};

// it's always better to put null if one of the two arguments is not required.
export default connect(mapStateToProps, null)(App);

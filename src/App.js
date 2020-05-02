import React, { Component } from "react";
import { Grid, Loader } from "semantic-ui-react";
import { Route, Redirect, Switch } from "react-router-dom";
import { connect } from "react-redux";
import { ToastContainer } from "react-toastify";
import jwtDecode from "jwt-decode";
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
import AddEnquiryForm from "./components/forms/addEnquiryForm";
import AddTypeForm from "./components/forms/addTypeForm";
import RegisterForm from "./components/forms/registerForm";
import LoginForm from "./components/forms/loginForm";
import Logout from "./components/logout";
import ProtectedRoute from "./components/common/protectedRoute";
import "./App.css";
import "react-toastify/dist/ReactToastify.css";

class App extends Component {
  state = {};

  componentDidMount() {
    try {
      const jwt = localStorage.getItem("token");

      const user = jwtDecode(jwt);
      console.log("USER", user);
      this.setState({ user });
    } catch (error) {
      //
    }
  }

  render() {
    // return <DemoAPI />;
    console.log("StoreReady..", this.props.storeReady);
    if (!this.props.storeReady) {
      console.log("Loading..", this.props.storeReady);
      return null;
    }

    const { user } = this.state;

    return (
      <React.Fragment>
        <ToastContainer />
        <div id="outer-container">
          <MainHeader user={user} />
          <main className="top-padding" id="page-wrap">
            <Grid padded={true} columns="two">
              <Grid.Column width="1"></Grid.Column>
              <Grid.Column width="14">
                {/* <DemoAPI /> */}
                <Switch>
                  <Route path="/register" component={RegisterForm}></Route>
                  <Route path="/login" component={LoginForm}></Route>
                  <Route path="/logout" component={Logout}></Route>
                  <ProtectedRoute path="/home" component={Home} />
                  <ProtectedRoute path="/batches/:id" component={Batch} />
                  <ProtectedRoute path="/batches" component={Batches} />
                  <ProtectedRoute path="/enquiries" component={Enquiries} />
                  <ProtectedRoute
                    path="/students/:batch"
                    component={AddStudentForm}
                  />
                  <ProtectedRoute path="/students" component={Students} />
                  <ProtectedRoute path="/accounts" component={Accounts} />
                  <ProtectedRoute
                    path="/birdview/addbranch"
                    component={AddBranchForm}
                  />
                  <ProtectedRoute
                    path="/birdview/addbatch"
                    component={AddBatchForm}
                  />
                  <ProtectedRoute
                    path="/birdview/addtype"
                    component={AddTypeForm}
                  />

                  <ProtectedRoute path="/birdview" component={BirdView} />
                  <ProtectedRoute path="/not-found" component={NotFound} />
                  {user && <Redirect from="/" exact to="/home" />}
                  {!user && <Redirect from="/" exact to="/login" />}
                  {user && <Redirect to="/home" />}
                  {!user && <Redirect to="/login" />}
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

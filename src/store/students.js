import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "./api";
import logger from "../services/logService";

// createSlice = createAction + createReducer
const slice = createSlice({
  name: "students",
  initialState: {
    list: null,
    itemsByBranch: null,
    itemsByBatch: null,
    currentstudent: null,
    loading: false,
    lastFetch: null,
  },

  reducers: {
    studentsRequested: (students, action) => {
      students.loading = true;
    },
    studentsReceived: (students, action) => {
      students.list = action.payload.data.students;
      students.itemsByBranch = action.payload.data.students_by_branch;
      students.itemsByBatch = action.payload.data.students_by_batch;
      students.loading = false;
      students.lastFetch = Date.now();
    },

    studentsRequestFailed: (students, action) => {
      students.loading = false;
    },
    studentAdded: (students, action) => {
      const newStudent = action.payload.data.data;
      students.list.push(newStudent);
      if (!(newStudent.branchId in students.itemsByBranch))
        students.itemsByBranch[newStudent.branchId] = [];
      students.itemsByBranch[newStudent.branchId].push(newStudent);

      if (!(newStudent.batchId in students.itemsByBatch))
        students.itemsByBatch[newStudent.batchId] = [];
      students.itemsByBatch[newStudent.batchId].push(newStudent);
    },
    studentUpdate: (students, action) => {
      console.log("Updated students:", action.payload);
    },
    studentSelect: (students, action) => {
      students.currentstudent = action.payload.data.data;
    },
  },
});

// named export. this need to imported with same name inside parenthesis
export const {
  studentsRequested,
  studentsReceived,
  studentAdded,
  studentSelect,
  studentUpdate,
  currentstudentsReceived,
} = slice.actions;

// default export. this can be imported by anyname without parantheis
export default slice.reducer;

// Action Creators
const url = "/students";

export const loadStudents = (selector = null) => (dispatch, getState) => {
  const { currentBranch } = getState().entities.branches;

  try {
    if (selector) {
      selector["branch"] = currentBranch._id;
    } else {
      selector = { branch: currentBranch._id };
    }

    return dispatch(
      apiCallBegan({
        url: url + "/getall",
        method: "post",
        data: selector,
        onStart: studentsRequested.type,
        onSuccess: studentsReceived.type,
        toastInfo: {
          doToast: false,
          onOK: "FROM_STATUS",
          onKO: "FROM_STATUS",
        },
      })
    );
  } catch (error) {
    logger.log(error);
  }
};

// give identifier as a dictionary to mongodb
export const getStudent = (identifier) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/getstudent",
      method: "post",
      data: identifier,
      onSuccess: studentSelect.type,
      toastInfo: {
        doToast: false,
        onOK: "FROM_STATUS",
        onKO: "FROM_STATUS",
      },
    })
  );
};

export const addStudent = (student) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: url + "/addstudent",
      method: "post",
      data: student,
      onSuccess: studentAdded.type,
      toastInfo: {
        doToast: true,
        onOK: "Added new Student",
        onKO: "FROM_STATUS",
      },
    })
  );
};

export const updateStudent = (student) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: "/all/upsert",
      method: "post",
      data: student,
      onSuccess: studentUpdate.type,
      toastInfo: {
        doToast: true,
        onOK: "Updated New Student",
        onKO: "FROM_STATUS",
      },
    })
  );
};

export const deleteStudent = (id) => (dispatch, getState) => {
  return dispatch(
    apiCallBegan({
      url: "/all/delete",
      method: "post",
      data: { _id: id },
      toastInfo: {
        doToast: true,
        onOK: "Deleted student",
        onKO: "FROM_STATUS",
      },
    })
  );
};

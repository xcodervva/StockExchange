const testAction = (action, payload, state, expectedMutation, done) => {
  let count = 0;

  // mock commit
  const commit = (type, payload) => {
    const mutation = expectedMutation[count];

    expect(mutation.type).toEqual(type);

    if (payload) {
      expect(mutation.payload).toEqual(payload);
    }

    count++;

    if (count >= expectedMutation.length) {
      done();
    }
  };

  // call the action with mocked store and arguments
  action({ commit, state }, payload);

  // check if no mutations should have been dispatched
  if (expectedMutation.length === 0) {
    expect(count).toEqual(0);

    done();
  }
};

export default testAction;

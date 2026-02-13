import renderer from 'react-test-renderer';

import MainTextEditor from './main_text_editor';

it('initializes', () => {
  const component = renderer.create(
    <MainTextEditor/>,
  );
  let tree = component.toJSON();
  expect(tree).toMatchSnapshot();

  // manually trigger the callback
  renderer.act(() => {
    tree.props.onMouseEnter();
  });
  // re-rendering
  tree = component.toJSON();
  expect(tree).toMatchSnapshot();
});
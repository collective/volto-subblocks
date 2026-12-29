# volto-subblocks

A widget for [Volto](https://github.com/plone/volto) to have a block with subblocks

To be used with mrs-developer, see [Volto docs](https://docs.voltocms.com/customizing/add-ons/) for further usage informations.

> If you are using Volto < 16, then use v1.2.3.

## Usage

This is meant to edit blocks with sub-blocks, where the sub-blocks are all of the same type.

### SubblocksEdit

The edit component of the parent block must extend the class `SubblocksEdit`.
If you want to enable drag&drop to reorder subblocks, you have to use the HOC 'withDNDContext'.

```jsx
export default withDNDContext(Edit);
```

In the `render()` function of this component, you have to:

- wrap all content with 'SubblocksWrapper' component:

```jsx
<SubblocksWrapper>...</SubblocksWrapper>
```

- iterate on `this.state.subblocks` to draw subblocks: all of them, in that order. `index` is the position of the subblock in that list; changing, deleting, selecting and moving a subblock all use it.
  `this.addSubblock()` assigns a UUID v4 to each new subblock. If you create or copy subblocks yourself, give each one a stable `id` that is unique within the block.
  Drag and drop uses `subblock-<index>` as a fallback for missing IDs, not for duplicate IDs.
- render each subblock passing this props:
  ```jsx
  <EditBlock
    key={subblock.id}
    data={subblock}
    index={subindex}
    selected={this.isSubblockSelected(subindex)}
    {...this.subblockProps}
  />
  ```

#### Usage

- You could insert the add button simply writing `{this.renderAddBlockButton()}`

* `this.state.subblocks`: contains subblocks. Used to iterate on subblocks
* `this.state.subIndexSelected`: contains the index of the current selected subblock
* `this.onChangeSubblocks(subblockIndex, subblock)`: function to call when a subblock value is changed.
  - _subblockIndex_: is the index of the subblock in subblocks array
  - _subblock_: is the subblock object with new value/values.
* `this.onMoveSubblock(dragIndex, hoverIndex)`: function to call when a subblock changes his position / order in subblock list.
  - _dragIndex_: initial index of the item
  - _hoverIndex_: destination index of the item.
* `this.onSubblockChangeFocus(index)`: called when the focus on subblocks changes.
  - _index_: is the index of the focused subblock.
* `this.deleteSubblock(index)`: function to call to delete subblock at _index_ position.
* `this.isSubblockSelected(index)`: return true if subblock ad _index_ position is selected.
* `this.renderAddBlockButton(title)`: renders the add block button.
  - _title_: if given, the title is displayed on button. Default the title is _'Add block'_.
* `this.subblockProps`: it's an object that contains default props for edit each subblock.

#### Example

```jsx
import React from 'react';
import {
  withDNDContext,
  SubblocksEdit,
  SubblocksWrapper,
} from 'volto-subblocks';
import EditBlock from './EditBlock';

class Edit extends SubblocksEdit {
  render() {
    if (__SERVER__) {
      return <div />;
    }

    return (
      <SubblocksWrapper>
        ...
        {this.state.subblocks.map((subblock, subindex) => (
          <EditBlock
            key={subblock.id}
            data={subblock}
            index={subindex}
            selected={this.isSubblockSelected(subindex)}
            {...this.subblockProps}
            openObjectBrowser={this.props.openObjectBrowser}
          />
        ))}
        {this.props.selected && this.renderAddBlockButton()}
        ...
      </SubblocksWrapper>
    );
  }
}

export default React.memo(withDNDContext(Edit));
```

### SubblockEdit

The edit component of the subblock must extend the class SubblockEdit

If you want to enable drag&drop to reorder subblocks, you have to compose with `injectDNDSubblocks`.

```jsx
export default compose(injectDNDSubblocks)(EditBlock);
```

In the `render()` function of this component, you have to:

- wrap all content with 'Subblock' component. By default Subblock component is draggable. If you prefer not to make subblocks draggable, you could add the prop `draggable={false}`:

```jsx
<Subblock subblock={this}>...</Subblock>
```

#### Example

```jsx
import React from 'react';
import { compose } from 'redux';
import { injectDNDSubblocks, SubblockEdit, Subblock } from 'volto-subblocks';

class EditBlock extends SubblockEdit {
  render() {
    if (__SERVER__) {
      return <div />;
    }

    return <Subblock subblock={this}>...</Subblock>;
  }
}

export default React.memo(compose(injectDNDSubblocks)(EditBlock));
```

### SubblocksWrapper

It's the wrapper to use in parent component.
Properties:

- `className`: to add class or classes to the wrapper.

The `node` property is no longer used: it never set `this.node`, and Volto focuses the selected block itself. Passing it does no harm.

#### Example

```jsx
<SubblocksWrapper className="additional_class">....</SubblocksWrapper>
```

### Subblock

It's the wrapper for each subblock. Use it in subblock edit component.
Properties:

- `subblock`: the current class instance of subblock
- `className`: to add class or classes to the wrapper.
- `draggable`: default `true`. If you don't want to make your subblock sortable with drag&drop, you can pass `false`.

#### Example

```jsx
<Subblock subblock={this} className="additional_class" draggable={false}>
  ....
</Subblock>
```

## Authors

This product was developed by **RedTurtle Technology** team.

[![RedTurtle Technology Site](https://avatars1.githubusercontent.com/u/1087171?s=100&v=4)](http://www.redturtle.it/)

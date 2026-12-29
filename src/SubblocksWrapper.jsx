import React from 'react';
import cx from 'classnames';

// Volto focuses the block when it is selected. The node prop used to be
// meant for that, but it never worked; it is still accepted and ignored.
const SubblocksWrapper = ({ className, children }) => {
  return (
    <div className={cx('volto-subblocks-wrapper', className)}>{children}</div>
  );
};

export default SubblocksWrapper;

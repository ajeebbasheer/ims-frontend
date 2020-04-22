import React, { Component } from "react";
import { Icon, Pagination } from "semantic-ui-react";

class PaginationItem extends Component {
  state = {};
  handleArrowPress = (factor) => {
    const { pageStart, pageEnd } = this.state;
    this.setState({ pageStart: pageStart + factor, pageEnd: pageEnd + factor });
  };
  render() {
    const { itemsCount, pageSize, onPageChange } = this.props;
    const pagesCount = Math.ceil(itemsCount / pageSize);

    return (
      <Pagination
        defaultActivePage={1}
        ellipsisItem={{
          content: <Icon name="ellipsis horizontal" />,
          icon: true,
        }}
        firstItem={{ content: <Icon name="angle double left" />, icon: true }}
        lastItem={{ content: <Icon name="angle double right" />, icon: true }}
        prevItem={{ content: <Icon name="angle left" />, icon: true }}
        nextItem={{ content: <Icon name="angle right" />, icon: true }}
        totalPages={pagesCount}
        onPageChange={onPageChange}
      />
    );
  }
}

export default PaginationItem;

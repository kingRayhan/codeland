const Header = () => {
  return (
    <box
      alignItems="center"
      flexDirection="row"
      justifyContent="center"
      gap={2}
    >
      <ascii-font font="tiny" text="Code" />
      <ascii-font font="tiny" text="Land" color={"gray"} />
    </box>
  );
};

export default Header;
